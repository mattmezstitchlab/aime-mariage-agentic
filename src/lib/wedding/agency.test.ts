import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { decideAccess } from "./access.ts";
import { CATALOG, artistSheet, missionFromProvider, rankProviders, scoreProvider, templateParts } from "./fleet.ts";
import { applyWebhook, buildSchedule, cancelOpen, classifyFlow, dailyScan, pennylaneCsv, planReminders, redateUnpaid, repriceUnpaid, snapshotFinances } from "./money.ts";
import { demoWedding } from "./seed.ts";
import type { Mission, Wedding } from "./types.ts";

const wedding = { id: "w1", dateISO: "2027-09-19", place: "Domaine · Provence" };

function mission(parts = templateParts("p30"), price = 10001): Mission {
  const provider = { ...CATALOG[0], priceCents: price };
  const built = missionFromProvider(provider, wedding, parts, "2026-01-01T00:00:00.000Z");
  if ("error" in built) throw new Error(built.error);
  return built;
}

describe("agence AIME", () => {
  it("compte douze profils fictifs et ne favorise pas le fondateur", () => {
    assert.equal(CATALOG.length, 12);
    assert.equal(CATALOG.filter((item) => item.fictional).length, 12);
    const founder = CATALOG.find((item) => item.id === "p-mez");
    assert.ok(founder?.founder);
    const need = { role: "Musique", dateISO: "2027-09-19", place: "Provence" };
    const scored = scoreProvider(founder!, need);
    assert.deepEqual(scored, scoreProvider({ ...founder!, founder: false }, need));
    const ranked = rankProviders(need);
    assert.equal(ranked[0]?.id, "p-silence");
    assert.notEqual(ranked[0]?.founder, true);
    assert.ok(ranked.some((item) => item.founder));
  });

  it("calcule 0 %, 30 %, 50 %, 100 % et trois échéances en centimes", () => {
    assert.deepEqual(buildSchedule(10001, templateParts("none"), wedding.dateISO, "a").ok && [], []);
    const zero = buildSchedule(5000, templateParts("none"), wedding.dateISO, "z");
    assert.equal(zero.ok && zero.rows.length, 0);
    const thirty = buildSchedule(10001, templateParts("p30"), wedding.dateISO, "b");
    assert.equal(thirty.ok && thirty.rows.map((row) => row.amountCents).join(","), "3000,7001");
    const half = buildSchedule(100, templateParts("p50"), wedding.dateISO, "c");
    assert.equal(half.ok && half.rows.map((row) => row.amountCents).join(","), "50,50");
    const full = buildSchedule(100, templateParts("p100"), wedding.dateISO, "d");
    assert.equal(full.ok && full.rows.length, 1);
    assert.equal(full.ok && full.rows[0]?.amountCents, 100);
    const three = buildSchedule(100, templateParts("three"), wedding.dateISO, "e");
    assert.equal(three.ok && three.rows.map((row) => row.amountCents).join(","), "30,30,40");
    assert.equal(buildSchedule(100, [{ percent: 40, offsetDays: 0, kind: "acompte" }], wedding.dateISO, "bad").ok, false);
    assert.equal(buildSchedule(-1, templateParts("p30"), wedding.dateISO, "neg").ok, false);
  });

  it("déplace la date, refuse un prix de contrat sans avenant, annule, encaisse, rembourse", () => {
    const rows = mission().installments;
    const moved = redateUnpaid(rows, "2027-09-19", "2027-09-20");
    assert.equal(moved.ok && moved.rows[0]?.due, "2027-05-23");
    assert.equal(moved.ok && moved.rows[1]?.due, "2027-09-20");
    const paid = applyWebhook(rows, [], { key: rows[0]!.key, installmentId: rows[0]!.id, type: "paid" }, true, false);
    assert.equal(paid.ok && paid.rows[0]?.status, "recue");
    const again = applyWebhook(paid.ok ? paid.rows : rows, paid.ok ? paid.keys : [], { key: rows[0]!.key, installmentId: rows[0]!.id, type: "paid" }, true, false);
    assert.equal(again.ok && again.duplicate, true);
    assert.equal(again.ok && again.rows[0]?.status, "recue");
    const down = applyWebhook(rows, [], { key: "autre", installmentId: rows[1]!.id, type: "paid" }, false, false);
    assert.equal(down.ok, false);
    assert.equal(down.rows[1]?.status, "prevue");
    const halted = applyWebhook(rows, [], { key: "h", installmentId: rows[1]!.id, type: "paid" }, true, true);
    assert.equal(halted.ok, false);
    const changed = repriceUnpaid(paid.ok ? paid.rows : rows, 20000, true, false);
    assert.equal(changed.ok, false);
    const amended = repriceUnpaid(paid.ok ? paid.rows : rows, 20000, true, true);
    assert.equal(amended.ok && amended.rows.filter((row) => row.status !== "recue").reduce((t, row) => t + row.amountCents, 0) + 3000, 20000);
    const refund = applyWebhook(paid.ok ? paid.rows : rows, paid.ok ? paid.keys : [], { key: "refund-1", installmentId: rows[0]!.id, type: "refund" }, true, false);
    assert.equal(refund.ok && refund.rows[0]?.status, "remboursee");
    const cancelled = cancelOpen(rows);
    assert.ok(cancelled.every((row) => row.status === "annulee"));
  });

  it("détecte l’impayé, isole deux mariages et n’envoie aucune relance", () => {
    const first = demoWedding();
    const second = demoWedding();
    second.id = "autre";
    const sample = mission();
    first.agency = { halted: false, missions: [sample], appliedKeys: [], reminded: [], dispute: false, solidarityFiscal: false };
    second.agency = { halted: false, missions: [{ ...sample, id: "autre-mission", installments: sample.installments.map((row) => ({ ...row, due: "2027-01-01", id: `x-${row.id}` })) }], appliedKeys: [], reminded: [], dispute: false, solidarityFiscal: false };
    const found = dailyScan([first, second], "2027-05-22");
    assert.equal(found.some((item) => item.weddingId === "autre" && item.code === "impaye"), true);
    assert.equal(found.some((item) => item.detail.includes("non envoyée")), true);
    const quiet = planReminders(sample.installments, "2027-05-22", [-30], [], true);
    assert.equal(quiet.length, 0);
  });

  it("sépare les fonds prestataires, refuse le reçu fiscal et la paie du président", () => {
    const rowMission = mission();
    const paid = applyWebhook(rowMission.installments, [], { key: rowMission.installments[0]!.key, installmentId: rowMission.installments[0]!.id, type: "paid" }, true, false);
    const weddingFile = demoWedding();
    weddingFile.agency = { halted: false, missions: [{ ...rowMission, model: "direct", installments: paid.ok ? paid.rows : rowMission.installments }], appliedKeys: [], reminded: [], dispute: false, solidarityFiscal: false };
    const figures = snapshotFinances(weddingFile);
    assert.equal(figures.vendorFundsCents, 3000);
    assert.equal(figures.platformRevenueCents, 0);
    assert.equal(figures.socialChargesCents, null);
    const csv = pennylaneCsv(weddingFile);
    assert.match(csv, /Numéro de compte/);
    assert.match(csv, /467100/);
    assert.equal(classifyFlow("prestation").receipt, false);
    assert.match(classifyFlow("don").reason, /désactivé/);
    assert.equal(decideAccess({ channel: "live", actor: "president", action: "encaisser_demo", weddingId: "w" }).allowed, false);
    assert.equal(decideAccess({ channel: "demo", actor: "president", action: "approuver_paie", weddingId: "w", beneficiaryId: "p-mez" }).allowed, false);
    assert.equal(decideAccess({ channel: "demo", actor: "tresorier", action: "approuver_paie", weddingId: "w", beneficiaryId: "p-mez" }).allowed, true);
    assert.equal(decideAccess({ channel: "demo", actor: "maries", action: "voir_dossier", weddingId: "b", actorWeddingId: "a" }).allowed, false);
    assert.equal(decideAccess({ channel: "demo", actor: "prestataire", action: "repondre_mission", weddingId: "w", providerId: "p-lina", mission: rowMission }).allowed, false);
  });

  it("prépare une fiche artiste sans taux ni déclaration", () => {
    const sheet = artistSheet({ name: "Matt Mez Sax", craft: "Saxophone", status: "à confirmer", employer: "non désigné", eligibleEmployer: false, dates: "2027-09-19 19:00", place: "Provence", nature: "représentation", grossCents: 120000 });
    assert.equal(sheet.netCents, null);
    assert.equal(sheet.contributionsCents, null);
    assert.equal(sheet.guso, "non_prepare");
    assert.match(sheet.formality, /Aucune déclaration/);
  });

  it("distingue acompte et arrhes sur le modèle 30 / 70", () => {
    const rows = buildSchedule(10000, templateParts("arrhes30"), wedding.dateISO, "arrhes");
    assert.equal(rows.ok && rows.rows[0]?.kind, "arrhes");
    assert.equal(rows.ok && rows.rows[1]?.kind, "solde");
    const after = buildSchedule(8000, templateParts("after"), wedding.dateISO, "apres");
    assert.equal(after.ok && after.rows[0]?.kind, "echeance");
    assert.equal(after.ok && after.rows[0]?.due, "2027-09-20");
  });
});

void 0 as unknown as Wedding;
