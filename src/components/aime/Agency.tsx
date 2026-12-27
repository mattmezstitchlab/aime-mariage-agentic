import { useState } from "react";
import { authorizeDemo, controlDay } from "@/lib/wedding/access.functions";
import type { DemoAction, DemoActor } from "@/lib/wedding/access";
import { AGENTS, CATALOG, FOUNDERS, moveMission, rankProviders, templateParts, missionFromProvider, artistSheet } from "@/lib/wedding/fleet";
import { applyWebhook, pennylaneCsv, snapshotFinances } from "@/lib/wedding/money";
import type { AgencyFile, Mission, MissionState, Wedding } from "@/lib/wedding/types";

const ACTORS: { id: DemoActor; label: string }[] = [
  { id: "maries", label: "Mariés" },
  { id: "prestataire", label: "Prestataire" },
  { id: "tresorier", label: "Trésorier" },
  { id: "president", label: "Président" },
];

const STATE_LABEL: Record<MissionState, string> = {
  suggestion: "Suggestion",
  a_autoriser: "À autoriser",
  invitation_envoyee: "Invitation notée",
  consultee: "Consultée",
  acceptee: "Acceptée",
  refusee: "Refusée",
  contre_proposition: "Contre-proposition",
  devis_accepte: "Devis accepté",
  contractualisee: "Contractualisée",
  acompte_recu: "Acompte reçu",
  realisee: "Prestation réalisée",
  solde_regle: "Solde réglé",
  cloturee: "Clôturée",
};

const cents = (value: number) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(value / 100);

function emptyAgency(): AgencyFile {
  return { halted: false, missions: [], appliedKeys: [], reminded: [], dispute: false, solidarityFiscal: false };
}

function download(data: string, name: string) {
  const url = URL.createObjectURL(new Blob([data], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 800);
}

export function ActorSwitch({ actor, onActor }: { actor: DemoActor; onActor: (actor: DemoActor) => void }) {
  return (
    <label className="money-input" style={{ maxWidth: 280 }}>
      <span>Démonstration — ce choix n’authentifie pas</span>
      <select aria-label="Rôle de démonstration" value={actor} onChange={(event) => onActor(event.target.value as DemoActor)}>
        {ACTORS.map((item) => (
          <option key={item.id} value={item.id}>
            {item.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function MissionBoard({
  wedding,
  actor,
  onActor,
  onChange,
  onNote,
}: {
  wedding: Wedding;
  actor: DemoActor;
  onActor: (actor: DemoActor) => void;
  onChange: (recipe: (current: Wedding) => Wedding, reason: string) => void;
  onNote: (message: string) => void;
}) {
  const agency = wedding.agency ?? emptyAgency();
  const taken = new Set(agency.missions.map((mission) => mission.providerId));
  const openRoles = [...new Set(CATALOG.map((item) => item.role))];
  const proposals = openRoles.flatMap((role) => {
    const best = rankProviders({ role, dateISO: wedding.dateISO, place: wedding.place }).find((item) => !taken.has(item.id));
    return best ? [best] : [];
  });

  async function allow(action: DemoAction, extra: Record<string, string | undefined> = {}) {
    try {
      const verdict = await authorizeDemo({
        data: {
          channel: "demo",
          actor,
          action,
          weddingId: wedding.id,
          actorWeddingId: actor === "maries" ? wedding.id : undefined,
          providerId: extra.providerId,
          missionProviderId: extra.missionProviderId,
          beneficiaryId: extra.beneficiaryId,
        },
      });
      if (!verdict.allowed) {
        onNote(verdict.reason);
        return false;
      }
      return true;
    } catch {
      onNote("Contrôle d’accès indisponible. Rien n’a été modifié.");
      return false;
    }
  }

  async function keep(providerId: string) {
    if (!(await allow("autoriser_suggestion"))) return;
    const provider = CATALOG.find((item) => item.id === providerId);
    if (!provider) return;
    const built = missionFromProvider(provider, wedding, templateParts("p30"), new Date().toISOString());
    if ("error" in built) {
      onNote(built.error);
      return;
    }
    onChange((current) => {
      const file = current.agency ?? emptyAgency();
      return { ...current, agency: { ...file, missions: [...file.missions, built] } };
    }, `Suggestion retenue · ${provider.role}`);
    onNote("Suggestion notée. Ce n’est pas une réservation.");
  }

  async function reply(mission: Mission, state: MissionState) {
    if (!(await allow("repondre_mission", { providerId: "p-saisons", missionProviderId: mission.providerId }))) return;
    const next = moveMission(mission, state, state === "refusee" ? "Refus noté. Aucune relance." : "Réponse notée dans ce mariage.", new Date().toISOString());
    if ("error" in next) {
      onNote(next.error);
      return;
    }
    onChange((current) => {
      const file = current.agency ?? emptyAgency();
      return { ...current, agency: { ...file, missions: file.missions.map((item) => (item.id === mission.id ? next : item)) } };
    }, state === "refusee" ? `Refus · ${mission.role}` : `Réponse · ${mission.role}`);
  }

  return (
    <section className="view-section">
      <div className="section-title-row">
        <div>
          <span className="section-kicker">AGENCE</span>
          <h2>Sélection, sans réservation</h2>
        </div>
        <ActorSwitch actor={actor} onActor={onActor} />
      </div>
      <p className="quiet-note">Profils fictifs, sauf l’offre du fondateur, indiquée comme telle. Aucune disponibilité n’est inventée. Un refus laisse le rôle ouvert et montre l’alternative suivante.</p>
      <div className="decision-list">
        {agency.missions.map((mission) => {
          const name = CATALOG.find((item) => item.id === mission.providerId)?.name ?? mission.providerId;
          const alternatives = mission.state === "refusee" ? rankProviders({ role: mission.role, dateISO: wedding.dateISO, place: wedding.place }).filter((item) => item.id !== mission.providerId).slice(0, 2) : [];
          return (
            <article className="decision-card" key={mission.id}>
              <div className="decision-card-top">
                <span className="category-tag">{mission.founder ? "Offre du fondateur" : "Profil fictif"}</span>
                <span className={mission.state === "refusee" ? "decision-status pending" : "decision-status"}>
                  <i />
                  {STATE_LABEL[mission.state]}
                </span>
              </div>
              <h2>
                {name} · {mission.role}
              </h2>
              <p>{mission.why}</p>
              <div className="option-line">
                <span>{mission.model === "direct" ? "Facture le prestataire" : mission.model === "salaire" ? "Modèle salaire" : "Prestation de la structure"}</span>
                <b>{cents(mission.priceCents)}</b>
              </div>
              {mission.installments.length === 0 ? <p className="quiet-note">Acompte 0 %. Aucune transaction.</p> : null}
              {mission.installments.map((row) => (
                <p key={row.id} className="feature-detail">
                  {row.kind} · {row.due} · {cents(row.amountCents)} · {row.status}
                </p>
              ))}
              {mission.state === "consultee" && (
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
                  <button className="inline-action" type="button" onClick={() => void reply(mission, "acceptee")}>
                    Accepter la mission
                  </button>
                  <button className="inline-action" type="button" onClick={() => void reply(mission, "refusee")}>
                    Refuser
                  </button>
                  <button className="inline-action" type="button" onClick={() => void reply(mission, "contre_proposition")}>
                    Contre-proposition
                  </button>
                </div>
              )}
              {alternatives.length > 0 && <p className="quiet-note">Alternatives : {alternatives.map((item) => `${item.name} (${cents(item.priceCents)})`).join(" · ")}. Rien n’est retenu.</p>}
            </article>
          );
        })}
      </div>
      <h2 style={{ fontWeight: 500, marginTop: 28 }}>Autres besoins encore ouverts</h2>
      <div className="task-list">
        {proposals.slice(0, 8).map((item) => (
          <div className="task-row" key={item.id}>
            <span className="task-main">
              <span>
                {item.name} · {item.role}
                {item.founder ? " · offre du fondateur" : ""}
              </span>
              <small>
                {cents(item.priceCents)} · {item.missing.join(" ") || "Critères déclarés couverts."}
              </small>
            </span>
            <button className="inline-action" type="button" onClick={() => void keep(item.id)}>
              Noter la suggestion
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export function FinancesView({
  wedding,
  actor,
  onActor,
  onChange,
  onNote,
}: {
  wedding: Wedding;
  actor: DemoActor;
  onActor: (actor: DemoActor) => void;
  onChange: (recipe: (current: Wedding) => Wedding, reason: string) => void;
  onNote: (message: string) => void;
}) {
  const figures = snapshotFinances(wedding);
  const [busy, setBusy] = useState(false);
  const sheet = artistSheet({
    name: FOUNDERS.artistName,
    craft: "Saxophone",
    status: "à confirmer par l’employeur",
    employer: "non désigné",
    eligibleEmployer: false,
    dates: wedding.dateLabel,
    place: wedding.place,
    nature: "représentation",
    grossCents: 120000,
  });
  const rows = [
    ["Budget prévisionnel", figures.forecastCents],
    ["Contractualisé", figures.contractedCents],
    ["Facturé en brouillon", figures.invoicedCents],
    ["Encaissé", figures.collectedCents],
    ["Remboursé", figures.paidOutCents],
    ["Reste à encaisser", figures.remainingToCollectCents],
    ["Trésorerie de la structure", figures.treasuryCents],
    ["Engagements futurs", figures.futureCommitmentsCents],
    ["Commissions", figures.commissionCents],
    ["Fonds des prestataires", figures.vendorFundsCents],
    ["Résultat propre", figures.forecastResultCents],
  ] as const;

  async function gate(action: DemoAction, channel: "demo" | "live", beneficiaryId?: string) {
    try {
      const verdict = await authorizeDemo({
        data: { channel, actor, action, weddingId: wedding.id, actorWeddingId: actor === "maries" ? wedding.id : undefined, beneficiaryId },
      });
      if (!verdict.allowed) {
        onNote(verdict.reason);
        return false;
      }
      return true;
    } catch {
      onNote("Contrôle d’accès indisponible. Rien n’a été modifié.");
      return false;
    }
  }

  async function simulate(installmentId: string, missionId: string) {
    if (!(await gate("encaisser_demo", "demo"))) return;
    if (wedding.agency?.halted) {
      onNote("Arrêt d’urgence. Aucun mouvement.");
      return;
    }
    onChange((current) => {
      const file = current.agency ?? emptyAgency();
      let keys = file.appliedKeys;
      const missions = file.missions.map((mission) => {
        if (mission.id !== missionId) return mission;
        const row = mission.installments.find((item) => item.id === installmentId);
        if (!row) return mission;
        const result = applyWebhook(mission.installments, keys, { key: row.key, installmentId, type: "paid" }, true, file.halted);
        if (!result.ok) return mission;
        keys = result.keys;
        return { ...mission, installments: result.rows };
      });
      return { ...current, agency: { ...file, missions, appliedKeys: keys } };
    }, "Webhook sandbox simulé");
    onNote("Encaissement simulé. Aucun argent n’a bougé.");
  }

  return (
    <>
      <section className="subpage-heading">
        <div>
          <h1>Finances</h1>
          <p>Chiffres de démonstration, en centimes. Les sommes des prestataires indépendants ne sont pas le chiffre d’affaires de la structure. Aucun paiement réel.</p>
        </div>
        <ActorSwitch actor={actor} onActor={onActor} />
      </section>
      <section className="feature-grid">
        {rows.map(([label, value]) => (
          <article className="feature-card" key={label}>
            <small>{label}</small>
            <strong>{cents(value)}</strong>
          </article>
        ))}
        <article className="feature-card">
          <small>Charges sociales estimées</small>
          <strong>Non calculées</strong>
          <span className="feature-detail">Les taux officiels ne sont pas embarqués.</span>
        </article>
      </section>
      <section className="view-section">
        <span className="section-kicker">ÉCHÉANCES</span>
        {(wedding.agency?.missions ?? []).map((mission) => (
          <div key={mission.id}>
            <h2 style={{ fontWeight: 500 }}>{mission.role}</h2>
            {mission.installments.length === 0 && <p className="quiet-note">Aucune transaction.</p>}
            {mission.installments.map((row) => (
              <div className="decision-line" key={row.id}>
                <span className={row.status === "recue" ? "status-dot done" : "status-dot pending"} />
                <span>
                  {row.kind} · {row.due} · {cents(row.amountCents)} · {row.status}
                  <small>{row.kind === "arrhes" ? "Arrhes, distinctes d’un acompte." : "Acompte, échéance ou solde."}</small>
                </span>
                {row.status === "prevue" && (
                  <button className="inline-action" type="button" onClick={() => void simulate(row.id, mission.id)}>
                    Simuler le webhook
                  </button>
                )}
              </div>
            ))}
          </div>
        ))}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 16 }}>
          <button className="inline-action" type="button" onClick={() => void gate("encaisser_demo", "live")}>
            Tenter un encaissement réel
          </button>
          <button
            className="inline-action"
            type="button"
            onClick={async () => {
              if (!(await gate("exporter", "demo"))) return;
              download(pennylaneCsv(wedding), "aime-pennylane-demo.csv");
              onNote("CSV de mapping. Ce n’est pas une comptabilité certifiée.");
            }}
          >
            Exporter le journal
          </button>
          <button
            className="inline-action"
            type="button"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              try {
                const result = await controlDay({ data: { channel: "demo", today: new Date().toISOString().slice(0, 10), weddings: [wedding] } });
                onNote(result.findings[0]?.detail ?? result.reason);
              } catch {
                onNote("Contrôle du jour indisponible.");
              } finally {
                setBusy(false);
              }
            }}
          >
            Contrôle du jour
          </button>
          <button
            className="inline-action"
            type="button"
            onClick={async () => {
              if (!(await gate("approuver_paie", "demo", "p-mez"))) return;
              onNote("Préparation notée. Aucun bulletin n’est émis.");
            }}
          >
            Approuver la paie du fondateur
          </button>
          <button
            className="inline-action"
            type="button"
            onClick={async () => {
              if (!(await gate("arret_urgence", "demo"))) return;
              onChange((current) => ({ ...current, agency: { ...(current.agency ?? emptyAgency()), halted: true } }), "Arrêt d’urgence");
              onNote("Dossier suspendu. Les calculs restent lisibles, les mouvements s’arrêtent.");
            }}
          >
            Arrêt d’urgence
          </button>
        </div>
      </section>
      <section className="view-section">
        <span className="section-kicker">ARTISTE</span>
        <h2>
          {sheet.identity} · {FOUNDERS.legalName}
        </h2>
        <p>
          {sheet.craft}. Statut {sheet.declaredStatus}. Brut saisi {cents(sheet.grossCents ?? 0)}. Net, cotisations et coût employeur : non calculés. {sheet.gusoNote} {sheet.limit}
        </p>
      </section>
      <section className="memory-quote">
        <span className="section-kicker">ARCHITECTURE RETENUE</span>
        <p>Modèle A, prestataire indépendant : Stripe Connect en charge directe, encaissement sur son compte après onboarding hébergé. La commission, si elle existe, doit être affichée.</p>
        <p>Modèle B, prestation globale de la structure : charge de destination, la structure est marchande. Modèle C, salaire : circuit distinct, jamais une facture.</p>
        <p>Revolut Business indique aujourd’hui les associations sans but lucratif comme non prises en charge. Le Revolut Pro personnel du fondateur ne reçoit ni les fonds de l’association ni ceux des prestataires. La trésorerie associative exige un compte professionnel éligible, encore à ouvrir.</p>
      </section>
    </>
  );
}

export function AgentRegistry() {
  const poles = [
    ["gouvernance", "Gouvernance"],
    ["mariage", "Mariage"],
    ["administratif", "Administratif et financier"],
  ] as const;
  return (
    <>
      {poles.map(([id, label]) => (
        <section className="view-section" key={id}>
          <span className="section-kicker">{label}</span>
          {AGENTS.filter((agent) => agent.pole === id).map((agent) => (
            <div className="decision-line" key={agent.id}>
              <span className="status-dot done" />
              <span>
                {agent.title}
                <small>
                  {agent.mission} {agent.level}. {agent.limits}
                </small>
              </span>
            </div>
          ))}
        </section>
      ))}
    </>
  );
}
