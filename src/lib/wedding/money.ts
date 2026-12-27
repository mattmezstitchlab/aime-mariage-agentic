import type { Installment, Mission, MoneyKind, SchedulePart, Wedding } from "./types.ts";

export function addDays(iso: string, days: number): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || !Number.isInteger(days)) return null;
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export type ScheduleResult = { ok: true; rows: Installment[] } | { ok: false; reason: string };

/** Échéancier en centimes. La dernière ligne non nulle absorbe l’arrondi. 0 % ne crée aucune transaction. */
export function buildSchedule(priceCents: number, parts: SchedulePart[], weddingISO: string, keyPrefix: string): ScheduleResult {
  if (!Number.isInteger(priceCents) || priceCents < 0) return { ok: false, reason: "Le prix doit être un nombre entier de centimes, positif ou nul." };
  if (!Array.isArray(parts) || parts.length === 0 || parts.length > 12) return { ok: false, reason: "L’échéancier doit avoir entre 1 et 12 lignes." };
  if (parts.some((part) => !Number.isInteger(part.percent) || part.percent < 0 || part.percent > 100 || !Number.isInteger(part.offsetDays))) {
    return { ok: false, reason: "Chaque pourcentage est un entier entre 0 et 100." };
  }
  const sum = parts.reduce((total, part) => total + part.percent, 0);
  if (sum === 0 || priceCents === 0) return { ok: true, rows: [] };
  if (sum !== 100) return { ok: false, reason: "Les pourcentages doivent totaliser 100, ou être tous à 0." };
  const dated = parts.map((part) => ({ part, due: addDays(weddingISO, part.offsetDays) }));
  if (dated.some((row) => !row.due)) return { ok: false, reason: "La date du mariage ne permet pas de calculer les échéances." };
  const active = dated.filter((row) => row.part.percent > 0);
  let allocated = 0;
  const rows: Installment[] = [];
  active.forEach((row, index) => {
    const amount = index === active.length - 1 ? priceCents - allocated : Math.floor((priceCents * row.part.percent) / 100);
    allocated += amount;
    if (amount <= 0 || !row.due) return;
    const kind: MoneyKind = row.part.kind;
    rows.push({
      id: `${keyPrefix}-${index + 1}`,
      due: row.due,
      amountCents: amount,
      kind,
      status: "prevue",
      key: `demo:${keyPrefix}:${index + 1}:paid`,
    });
  });
  if (rows.reduce((total, row) => total + row.amountCents, 0) !== priceCents) return { ok: false, reason: "L’échéancier ne retombe pas sur le prix." };
  return { ok: true, rows };
}

const FROZEN: Installment["status"][] = ["recue", "remboursee"];

export function redateUnpaid(rows: Installment[], previousISO: string, nextISO: string): ScheduleResult {
  const delta = daysBetween(previousISO, nextISO);
  if (delta === null) return { ok: false, reason: "Date de mariage illisible." };
  const next = rows.map((row) => {
    if (FROZEN.includes(row.status) || row.status === "annulee") return row;
    const due = addDays(row.due, delta);
    if (!due) return row;
    return { ...row, due };
  });
  return { ok: true, rows: next };
}

export function repriceUnpaid(rows: Installment[], nextPriceCents: number, contracted: boolean, amendment: boolean): ScheduleResult {
  if (!Number.isInteger(nextPriceCents) || nextPriceCents < 0) return { ok: false, reason: "Prix illisible." };
  if (contracted && !amendment) return { ok: false, reason: "Un contrat accepté ne change pas de prix sans un nouvel accord." };
  const paid = rows.filter((row) => FROZEN.includes(row.status)).reduce((total, row) => total + row.amountCents, 0);
  if (nextPriceCents < paid) return { ok: false, reason: "Le nouveau prix est inférieur aux sommes déjà encaissées. Il faut un remboursement explicite." };
  const open = rows.filter((row) => row.status === "prevue" || row.status === "exigee");
  const rest = nextPriceCents - paid;
  if (open.length === 0) return rest === 0 ? { ok: true, rows } : { ok: false, reason: "Aucune échéance ouverte pour absorber l’écart." };
  let allocated = 0;
  const amounts = open.map((row, index) => {
    const amount = index === open.length - 1 ? rest - allocated : Math.floor((rest * row.amountCents) / Math.max(1, open.reduce((t, item) => t + item.amountCents, 0)));
    allocated += amount;
    return amount;
  });
  let cursor = 0;
  const next = rows.map((row) => {
    if (row.status !== "prevue" && row.status !== "exigee") return row;
    const amountCents = amounts[cursor] ?? 0;
    cursor += 1;
    return { ...row, amountCents };
  }).filter((row) => row.amountCents > 0 || FROZEN.includes(row.status) || row.status === "annulee");
  return { ok: true, rows: next };
}

export function cancelOpen(rows: Installment[]): Installment[] {
  return rows.map((row) => (row.status === "prevue" || row.status === "exigee" ? { ...row, status: "annulee" } : row));
}

export type CaptureResult =
  | { ok: true; rows: Installment[]; keys: string[]; duplicate: boolean }
  | { ok: false; reason: string; rows: Installment[]; keys: string[] };

export function applyWebhook(rows: Installment[], keys: string[], event: { key: string; installmentId: string; type: "paid" | "refund" }, providerUp: boolean, halted: boolean): CaptureResult {
  if (!providerUp) return { ok: false, reason: "Fournisseur de paiement indisponible. Aucune écriture.", rows, keys };
  if (halted) return { ok: false, reason: "Arrêt d’urgence. Aucun mouvement.", rows, keys };
  if (keys.includes(event.key)) return { ok: true, rows, keys, duplicate: true };
  const target = rows.find((row) => row.id === event.installmentId);
  if (!target) return { ok: false, reason: "Échéance introuvable.", rows, keys };
  if (event.type === "paid") {
    if (target.status === "annulee") return { ok: false, reason: "Échéance annulée.", rows, keys };
    if (target.amountCents <= 0) return { ok: false, reason: "Un montant nul ne crée pas de transaction.", rows, keys };
    return {
      ok: true,
      duplicate: false,
      keys: [...keys, event.key],
      rows: rows.map((row) => (row.id === target.id ? { ...row, status: "recue" } : row)),
    };
  }
  if (target.status !== "recue") return { ok: false, reason: "Rien à rembourser sur cette échéance.", rows, keys };
  return {
    ok: true,
    duplicate: false,
    keys: [...keys, event.key],
    rows: rows.map((row) => (row.id === target.id ? { ...row, status: "remboursee" } : row)),
  };
}

export type Reminder = { id: string; installmentId: string; offset: number; due: string };

export function planReminders(rows: Installment[], today: string, offsets: number[], seen: string[], stopped: boolean): Reminder[] {
  if (stopped) return [];
  const notes: Reminder[] = [];
  for (const row of rows) {
    if (row.status !== "prevue" && row.status !== "exigee") continue;
    for (const offset of offsets) {
      const when = addDays(row.due, offset);
      const id = `${row.id}:${offset}`;
      if (when === today && !seen.includes(id)) notes.push({ id, installmentId: row.id, offset, due: row.due });
    }
  }
  return notes;
}

export const DEFAULT_REMINDERS = [-30, -15, -7, -3, 0, 3, 7];

export type ScanFinding = { weddingId: string; code: string; detail: string };

export function dailyScan(weddings: Wedding[], today: string): ScanFinding[] {
  const findings: ScanFinding[] = [];
  for (const wedding of weddings) {
    const agency = wedding.agency;
    if (!agency) continue;
    const stopped = agency.halted || agency.dispute;
    for (const mission of agency.missions) {
      if (mission.state === "refusee" || mission.state === "cloturee") continue;
      for (const row of mission.installments) {
        if ((row.status === "prevue" || row.status === "exigee") && row.due < today) {
          findings.push({ weddingId: wedding.id, code: "impaye", detail: `${mission.role} · échéance ${row.due} non confirmée.` });
        }
      }
      if (!stopped) {
        for (const note of planReminders(mission.installments, today, DEFAULT_REMINDERS, agency.reminded, false)) {
          findings.push({ weddingId: wedding.id, code: "relance", detail: `${mission.role} · J${note.offset >= 0 ? "+" : ""}${note.offset} · non envoyée (aucun service configuré).` });
        }
      }
      if (mission.state === "contractualisee" && mission.installments.some((row) => row.kind === "acompte" && row.status === "prevue" && row.due <= today)) {
        findings.push({ weddingId: wedding.id, code: "acompte", detail: `${mission.role} · acompte prévu non reçu.` });
      }
    }
  }
  return findings;
}

const CONTRACTED: Mission["state"][] = ["contractualisee", "acompte_recu", "realisee", "solde_regle", "cloturee"];

export type FinanceSnapshot = {
  forecastCents: number;
  contractedCents: number;
  invoicedCents: number;
  collectedCents: number;
  paidOutCents: number;
  remainingToPayCents: number;
  remainingToCollectCents: number;
  treasuryCents: number;
  futureCommitmentsCents: number;
  commissionCents: number;
  vendorFundsCents: number;
  platformRevenueCents: number;
  socialChargesCents: null;
  reservesCents: number;
  forecastResultCents: number;
};

export function snapshotFinances(wedding: Wedding, commissionBps = 0): FinanceSnapshot {
  const missions = wedding.agency?.missions ?? [];
  const forecastCents = Math.round(wedding.budgetEnvelope * 100);
  let contractedCents = 0;
  let invoicedCents = 0;
  let collectedCents = 0;
  let paidOutCents = 0;
  let remainingToCollectCents = 0;
  let vendorFundsCents = 0;
  let organizerCents = 0;
  for (const mission of missions) {
    if (CONTRACTED.includes(mission.state) || mission.state === "devis_accepte") contractedCents += mission.priceCents;
    const billed = mission.installments.filter((row) => row.status !== "annulee");
    invoicedCents += billed.reduce((total, row) => total + row.amountCents, 0);
    for (const row of mission.installments) {
      if (row.status === "recue") {
        collectedCents += row.amountCents;
        if (mission.model === "direct") vendorFundsCents += row.amountCents;
        if (mission.model === "organisateur") organizerCents += row.amountCents;
      }
      if (row.status === "remboursee") paidOutCents += row.amountCents;
      if (row.status === "prevue" || row.status === "exigee") remainingToCollectCents += row.amountCents;
    }
  }
  const commissionCents = Math.floor((organizerCents * commissionBps) / 10000);
  const platformRevenueCents = organizerCents + commissionCents;
  const treasuryCents = collectedCents - paidOutCents - vendorFundsCents;
  return {
    forecastCents,
    contractedCents,
    invoicedCents,
    collectedCents,
    paidOutCents,
    remainingToPayCents: remainingToCollectCents,
    remainingToCollectCents,
    treasuryCents,
    futureCommitmentsCents: remainingToCollectCents,
    commissionCents,
    vendorFundsCents,
    platformRevenueCents,
    socialChargesCents: null,
    reservesCents: 0,
    forecastResultCents: platformRevenueCents - paidOutCents,
  };
}

/** Export prérempli pour un mapping Pennylane. Ce n’est pas un FEC certifié. */
export function pennylaneCsv(wedding: Wedding): string {
  const header = "Date,Numéro de compte,Débit,Crédit,Libellé";
  const lines = [header];
  for (const mission of wedding.agency?.missions ?? []) {
    for (const row of mission.installments) {
      if (row.status !== "recue" && row.status !== "remboursee") continue;
      const euros = (row.amountCents / 100).toFixed(2);
      const account = mission.model === "direct" ? "467100" : mission.model === "salaire" ? "641100" : "706100";
      const label = `${mission.model === "direct" ? "Fonds prestataire" : mission.model === "salaire" ? "Salaire" : "Prestation structure"} · ${mission.role}`.replaceAll(",", " ");
      if (row.status === "recue") lines.push(`${row.due},${account},0.00,${euros},${label}`);
      else lines.push(`${row.due},${account},${euros},0.00,Remboursement ${label}`);
    }
  }
  return lines.join("\n");
}

export function classifyFlow(kind: "prestation" | "cotisation" | "don" | "cagnotte" | "subvention" | "salaire" | "frais" | "commission"): { receipt: false; reason: string } {
  if (kind === "prestation" || kind === "commission" || kind === "salaire" || kind === "frais") {
    return { receipt: false, reason: "Ce flux n’est pas un don. Aucun reçu fiscal." };
  }
  return { receipt: false, reason: "Module solidarité désactivé : l’éligibilité fiscale de l’association n’est pas confirmée." };
}

function daysBetween(from: string, to: string): number | null {
  const start = addDays(from, 0);
  const end = addDays(to, 0);
  if (!start || !end) return null;
  const a = Date.parse(`${start}T00:00:00Z`);
  const b = Date.parse(`${end}T00:00:00Z`);
  return Math.round((b - a) / 86400000);
}
