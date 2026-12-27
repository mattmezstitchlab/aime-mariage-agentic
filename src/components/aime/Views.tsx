import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { CalendarDays, Check, ChevronRight, MapPin, Store, Users, Wallet } from "lucide-react";
import { assess, DOMAIN_LABEL, euro, genesis, mayInvokeModel, deterministicCreation, CREATIVE_KINDS, participationOf, serializeLibrary } from "@/lib/wedding/engine";
import { composeCreation } from "@/lib/wedding/compose.functions";
import { DOMAIN_IDS, type Creation, type DomainId, type Proposal, type Vendor, type Wedding } from "@/lib/wedding/types";
import type { Library } from "@/lib/wedding/types";
import { FleetBoard } from "./Fleet";

const photos = [
  { src: "/images/provence-gallery-main.jpg", alt: "Domaine provençal entouré de jardins" },
  { src: "/images/provence-ceremony.jpg", alt: "Cérémonie dans un domaine" },
  { src: "/images/provence-garden.jpg", alt: "Allée de jardin en Provence" },
  { src: "/images/provence-reception.png", alt: "Réception sous les arbres" },
];

export function ProjectView({ wedding, onPhoto }: { wedding: Wedding; onPhoto: (index: number) => void }) {
  const report = assess(wedding);
  const progress = wedding.tasks.length ? Math.round((wedding.tasks.filter((t) => t.done).length / wedding.tasks.length) * 100) : 0;
  const urgent = report.alerts.filter((a) => a.severity !== "info").slice(0, 3);
  const pendingVendors = wedding.vendors.map(participationOf).filter((vendor) => vendor.suggestion?.reply === "en attente");
  return (
    <>
      <section className="detail-hero">
        <div className="photo-gallery" aria-label="Galerie du lieu">
          <button className="gallery-photo gallery-main" type="button" onClick={() => onPhoto(0)}>
            <img src={photos[0].src} alt={photos[0].alt} />
            <span className="photo-caption">Le lieu · Provence</span>
          </button>
          {photos.slice(1).map((photo, index) => (
            <button key={photo.src} className={`gallery-photo gallery-small gallery-small-${index + 1}`} type="button" onClick={() => onPhoto(index + 1)}>
              <img src={photo.src} alt={photo.alt} />
            </button>
          ))}
          <button className="gallery-count" type="button" onClick={() => onPhoto(0)}>
            Voir les 4 photos
          </button>
        </div>
        <div className="wedding-details">
          <div className="tags">
            <span>Mariage</span>
            <span>{wedding.place.split("·")[1]?.trim() || "Lieu"}</span>
            <span>{wedding.guestsTarget} invités</span>
          </div>
          <div className="detail-title-row">
            <h1>{wedding.title}</h1>
            <div className="hero-budget">
              <small>ENVELOPPE PRÉVUE</small>
              <strong>{euro(wedding.budgetEnvelope)}</strong>
            </div>
          </div>
          <div className="facts-row">
            <span>
              <MapPin size={17} />
              {wedding.place}
            </span>
            <span>
              <CalendarDays size={17} />
              {wedding.dateLabel.replace(/^Samedi /, "")}
            </span>
            <span>
              <Users size={17} />
              {wedding.guestsTarget} invités
            </span>
          </div>
          <div className="description-block">
            <h2>À propos de votre journée</h2>
            <p>{wedding.vision}</p>
            <p>Une seule mémoire. Chaque chiffre modifié est relu par le moteur, sans rien envoyer ni signer.</p>
          </div>
          <div className="hero-meta">
            <span>
              <i className="meta-dot" /> {report.days === null ? "Date à préciser" : report.days >= 0 ? `${report.days} jours avant le jour J` : "La date est passée"}
            </span>
            <span>{progress}% du plan accompli</span>
          </div>
          <div className="hero-progress">
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>
      </section>
      <section className="features-section">
        <div className="section-title-row">
          <h2>Les repères</h2>
          <Link className="subtle-link" to="/cadran">
            Ouvrir le cadran <ChevronRight size={15} />
          </Link>
        </div>
        <div className="feature-grid">
          <Feature kicker="LE GRAND JOUR" title={wedding.dateLabel.replace(/^Samedi /, "")} detail={wedding.place} icon={<CalendarDays size={17} />} href="/memoire" />
          <Feature kicker="INVITÉS" title={`${wedding.guestsTarget} personnes`} detail={`${report.listedGuests} déjà nommées`} icon={<Users size={17} />} href="/organisation" />
          <Feature kicker="PRÉVU · ENGAGÉ" title={euro(report.planned)} detail={`${euro(report.committed)} engagés`} icon={<Wallet size={17} />} href="/budget" />
          <Feature kicker="À TRANCHER" title={wedding.decisions.find((d) => d.status === "À trancher")?.title ?? "Tout est décidé"} detail={`${report.openDecisions} ouvertes`} icon={<Check size={17} />} href="/decisions" />
          <Feature
            kicker="PRESTATAIRES"
            title={`${pendingVendors.length} réponses attendues`}
            detail={`${wedding.vendors.filter((vendor) => vendor.status === "confirmé").length} déjà confirmés`}
            icon={<Store size={17} />}
            href="/prestataires"
          />
        </div>
      </section>
      <section className="view-section">
        <div className="section-title-row">
          <div>
            <span className="section-kicker">PRESTATAIRES</span>
            <h2>Participations suggérées par la flotte</h2>
          </div>
          <Link className="subtle-link" to="/prestataires">
            Ouvrir la page <ChevronRight size={15} />
          </Link>
        </div>
        {pendingVendors.length === 0 && <p className="quiet-note">Aucune participation n’attend de réponse.</p>}
        <div className="task-list">
          {pendingVendors.map((vendor) => (
            <div className="task-row" key={vendor.id}>
              <span className="task-main">
                <span>
                  {suggestedName(vendor)} · {vendor.role}
                </span>
                <small>{vendor.suggestion?.pitch}</small>
              </span>
            </div>
          ))}
        </div>
      </section>
      <section className="below-grid">
        <div className="lower-section">
          <div className="section-title-row">
            <div>
              <span className="section-kicker">PROCHAINES ACTIONS</span>
              <h2>Ce qui attend une main</h2>
            </div>
          </div>
          <div className="task-list">
            {wedding.tasks.filter((t) => !t.done).slice(0, 3).map((task) => (
              <div className="task-row" key={task.id}>
                <span className="task-main">
                  <span>{task.title}</span>
                  <small>
                    {task.owner} · {task.due}
                  </small>
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="lower-section">
          <span className="section-kicker">RISQUES ET RECOMMANDATIONS</span>
          <h2 style={{ fontWeight: 500, margin: "8px 0 12px" }}>Pourquoi le moteur s’arrête là</h2>
          {urgent.length === 0 && <p className="quiet-note">Aucun point bloquant sur les données actuelles.</p>}
          {urgent.map((alert) => (
            <div className="decision-line" key={alert.id}>
              <span className={alert.severity === "blocking" ? "status-dot pending" : "status-dot done"} />
              <span>
                {alert.title}
                <small>
                  {alert.why} {alert.next}
                </small>
              </span>
            </div>
          ))}
        </div>
      </section>
      <section className="below-grid second-row">
        <div className="lower-section">
          <span className="section-kicker">DERNIER CHANGEMENT</span>
          <h2 style={{ fontWeight: 500, marginTop: 8 }}>{wedding.lastEffect?.summary ?? "Aucune modification depuis l’ouverture"}</h2>
          <div className="chain">
            {(wedding.lastEffect?.deltas ?? []).map((row) => (
              <span key={row.label}>
                {row.label} {row.before} → {row.after}
              </span>
            ))}
          </div>
        </div>
        <div className="lower-section memory-quote">
          <span className="section-kicker">LE FIL</span>
          <h2>À garder en tête</h2>
          <p>“{wedding.vision.split("\n")[0]}”</p>
        </div>
      </section>
    </>
  );
}

function Feature({ kicker, title, detail, icon, href }: { kicker: string; title: string; detail: string; icon: React.ReactNode; href: "/memoire" | "/organisation" | "/budget" | "/decisions" | "/prestataires" }) {
  return (
    <Link className="feature-card" to={href}>
      <span className="feature-head">
        <i>{icon}</i>
      </span>
      <small>{kicker}</small>
      <strong>{title}</strong>
      <span className="feature-detail">{detail}</span>
    </Link>
  );
}

function suggestedName(vendor: Vendor) {
  if (vendor.suggestion?.proposedName && vendor.name === "À choisir") return vendor.suggestion.proposedName;
  return vendor.name;
}

export function VendorsView({ wedding, onReply }: { wedding: Wedding; onReply: (id: string, reply: "acceptée" | "refusée") => void }) {
  const pending = wedding.vendors.map(participationOf).filter((vendor) => vendor.suggestion?.reply === "en attente");
  const answered = wedding.vendors.map(participationOf).filter((vendor) => vendor.suggestion && vendor.suggestion.reply !== "en attente");
  const settled = wedding.vendors.filter((vendor) => !vendor.suggestion && vendor.status === "confirmé");
  return (
    <>
      <section className="subpage-heading">
        <div>
          <h1>Prestataires</h1>
          <p>La flotte suggère une participation. Valider ou refuser note la réponse ici. Aucun message n’est envoyé, rien n’est signé ni payé. L’identité reste déclarée, pas vérifiée.</p>
        </div>
      </section>
      <section className="view-section">
        <span className="section-kicker">EN ATTENTE</span>
        <h2>À valider ou à refuser</h2>
        {pending.length === 0 && <p className="quiet-note">Aucune suggestion en attente.</p>}
        <div className="decision-list">
          {pending.map((vendor) => (
            <article className="decision-card" key={vendor.id}>
              <div className="decision-card-top">
                <span className="category-tag">{vendor.role}</span>
                <span className="decision-status pending">
                  <i />
                  Suggéré
                </span>
              </div>
              <h2>{suggestedName(vendor)}</h2>
              <p>{vendor.suggestion?.pitch}</p>
              <div className="option-line">
                <span>Créneau</span>
                <b>
                  {vendor.from} – {vendor.until} · {euro(vendor.cost)}
                  {vendor.critical ? " · rôle critique" : ""}
                </b>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
                <button className="inline-action" type="button" onClick={() => onReply(vendor.id, "acceptée")}>
                  <Check size={14} /> Valider la participation
                </button>
                <button className="inline-action" type="button" onClick={() => onReply(vendor.id, "refusée")}>
                  Refuser
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="view-section">
        <span className="section-kicker">RÉPONSES</span>
        <h2>Déjà notées</h2>
        {answered.length === 0 && <p className="quiet-note">Pas encore de oui ni de non.</p>}
        {answered.map((vendor) => (
          <div className="decision-line" key={vendor.id}>
            <span className={vendor.suggestion?.reply === "acceptée" ? "status-dot done" : "status-dot pending"} />
            <span>
              {vendor.name} · {vendor.role}
              <small>{vendor.suggestion?.reply === "acceptée" ? "Participation acceptée. Le statut passe à confirmé, sans contrat nouveau." : "Participation refusée. Aucune relance n’est envoyée."}</small>
            </span>
          </div>
        ))}
      </section>
      <section className="view-section">
        <span className="section-kicker">DÉJÀ AU PROJET</span>
        {settled.length === 0 && <p className="quiet-note">Aucun prestataire confirmé en dehors des suggestions.</p>}
        {settled.map((vendor) => (
          <div className="decision-line" key={vendor.id}>
            <span className="status-dot done" />
            <span>
              {vendor.name} · {vendor.role}
              <small>
                {vendor.from} – {vendor.until} · {euro(vendor.cost)}
              </small>
            </span>
          </div>
        ))}
      </section>
    </>
  );
}

export function BudgetView({ wedding, onExpense }: { wedding: Wedding; onExpense: (id: string, key: "planned" | "committed" | "paid", value: number) => void }) {
  const report = assess(wedding);
  return (
    <>
      <section className="subpage-heading">
        <div>
          <h1>Budget</h1>
          <p>Prévu, engagé, payé, reste à payer, marge. Une saisie, partout.</p>
        </div>
      </section>
      <section className="budget-topline">
        <div>
          <span className="section-kicker">ENVELOPPE</span>
          <h2>{euro(wedding.budgetEnvelope)}</h2>
          <p>{report.over ? "Le prévisionnel dépasse l’enveloppe." : "Le prévisionnel tient dans l’enveloppe."}</p>
        </div>
        <div className="budget-summary">
          <div>
            <small>Prévu</small>
            <b>{euro(report.planned)}</b>
          </div>
          <div>
            <small>Engagé</small>
            <b>{euro(report.committed)}</b>
          </div>
          <div>
            <small>Payé</small>
            <b>{euro(report.paid)}</b>
          </div>
          <div>
            <small>À payer</small>
            <b>{euro(report.remainingPay)}</b>
          </div>
          <div>
            <small>Marge</small>
            <b>{euro(report.margin)}</b>
          </div>
        </div>
      </section>
      <div className="expense-table">
        <div className="expense-head">
          <span>POSTE</span>
          <span>PRÉVU</span>
          <span>ENGAGÉ</span>
          <span>PAYÉ</span>
        </div>
        {wedding.expenses.map((expense) => (
          <div className="expense-row" key={expense.id}>
            <span className="expense-name">
              {expense.name}
              <small>
                {expense.note}
                {expense.scalesWithGuests ? " · suit les invités" : ""}
              </small>
            </span>
            {(["planned", "committed", "paid"] as const).map((key) => (
              <label className="money-input" key={key}>
                <span>€</span>
                <input
                  aria-label={`${key} ${expense.name}`}
                  type="number"
                  min={0}
                  defaultValue={expense[key]}
                  key={`${expense.id}-${key}-${expense[key]}`}
                  onBlur={(event) => onExpense(expense.id, key, Math.max(0, Number(event.target.value) || 0))}
                />
              </label>
            ))}
          </div>
        ))}
      </div>
      <p className="quiet-note">La cagnotte indique {euro(wedding.potCollected)} collectés sur {euro(wedding.potGoal)}. Aucun paiement n’est lancé.</p>
    </>
  );
}

export function OrganisationView({ wedding, onToggle }: { wedding: Wedding; onToggle: (id: string) => void }) {
  const [domain, setDomain] = useState<DomainId>("calendrier");
  const report = assess(wedding);
  return (
    <>
      <section className="subpage-heading">
        <div>
          <h1>Organisation</h1>
          <p>
            {report.openTasks} tâches ouvertes · {report.seats} places · {report.tablesNeeded} tables utiles
          </p>
        </div>
      </section>
      <div className="chain" role="tablist" aria-label="Domaines">
        {DOMAIN_IDS.map((id) => (
          <button key={id} type="button" className={domain === id ? "on" : ""} aria-pressed={domain === id} onClick={() => setDomain(id)}>
            {DOMAIN_LABEL[id]}
          </button>
        ))}
      </div>
      <DomainBody domain={domain} wedding={wedding} onToggle={onToggle} />
    </>
  );
}

function DomainBody({ domain, wedding, onToggle }: { domain: DomainId; wedding: Wedding; onToggle: (id: string) => void }) {
  if (domain === "calendrier" || domain === "musique" || domain === "logistique" || domain === "messages" || domain === "souvenirs") {
    const tasks = wedding.tasks.filter((t) => t.domain === domain);
    const notes = domain === "musique" ? wedding.music : domain === "logistique" ? wedding.logistics : domain === "messages" ? wedding.messages : domain === "souvenirs" ? wedding.souvenirs : [];
    return (
      <section className="view-section">
        {domain === "calendrier" &&
          wedding.timeline.map((beat) => (
            <div className="task-row" key={beat.id}>
              <span className="task-main">
                <span>
                  {beat.time} · {beat.title}
                </span>
                <small>
                  {beat.track} · {beat.owner}
                </small>
              </span>
            </div>
          ))}
        {notes.map((item) => (
          <div className="decision-line" key={item.id}>
            <span className="status-dot done" />
            <span>
              {item.title}
              <small>
                {item.status} · {item.note}
              </small>
            </span>
          </div>
        ))}
        {tasks.map((task) => (
          <button key={task.id} type="button" className={task.done ? "task-row is-done" : "task-row"} onClick={() => onToggle(task.id)}>
            <span className={task.done ? "task-check checked" : "task-check"}>{task.done ? "✓" : ""}</span>
            <span className="task-main">
              <span>{task.title}</span>
              <small>
                {task.due} · {task.owner}
              </small>
            </span>
          </button>
        ))}
      </section>
    );
  }
  if (domain === "invites") {
    return (
      <section className="view-section">
        <p className="quiet-note">
          Cible {wedding.guestsTarget}. Liste nommée {wedding.parties.reduce((n, p) => n + p.count, 0)}. Jauge du lieu {wedding.venueCapacity}.
        </p>
        {wedding.parties.map((party) => (
          <div className="task-row" key={party.id}>
            <span className="task-main">
              <span>{party.name}</span>
              <small>
                {party.count} personnes · {party.confirmed} confirmées · {party.declined} refus · {party.dietary || "sans régime noté"}
              </small>
            </span>
          </div>
        ))}
      </section>
    );
  }
  if (domain === "tables") {
    return (
      <section className="view-section">
        <div className="feature-grid">
          {wedding.tables.map((table) => (
            <article key={table.id} className="feature-card">
              <strong>{table.name}</strong>
              <span className="feature-detail">{table.seats} places</span>
            </article>
          ))}
        </div>
      </section>
    );
  }
  if (domain === "prestataires" || domain === "contrats") {
    const rows = domain === "prestataires" ? wedding.vendors : wedding.contracts;
    return (
      <section className="view-section">
        {rows.map((row) => (
          <div className="decision-line" key={row.id}>
            <span className={"status" in row && (row.status === "indisponible" || row.status === "manquant") ? "status-dot pending" : "status-dot done"} />
            <span>
              {"role" in row ? `${row.role} · ${row.name}` : row.title}
              <small>
                {row.status} · {euro("cost" in row ? row.cost : row.amount)}
                {"from" in row ? ` · ${row.from}–${row.until}` : ""}
                {"note" in row ? ` · ${row.note}` : ""}
              </small>
            </span>
          </div>
        ))}
      </section>
    );
  }
  return (
    <section className="view-section">
      <p>
        Objectif {euro(wedding.potGoal)}, déjà indiqué {euro(wedding.potCollected)}. La cagnotte ne déclenche aucun versement.
      </p>
      <p className="quiet-note">Le budget détaillé est dans l’onglet Budget. Les deux lisent la même enveloppe.</p>
    </section>
  );
}

export function DecisionsView({ wedding, onValidate, onAdd }: { wedding: Wedding; onValidate: (id: string) => void; onAdd: (title: string) => void }) {
  const [draft, setDraft] = useState("");
  return (
    <>
      <section className="subpage-heading">
        <div>
          <h1>Décisions</h1>
          <p>Une décision n’est validée que lorsque vous le dites.</p>
        </div>
      </section>
      <form
        className="capsule-field"
        onSubmit={(event) => {
          event.preventDefault();
          if (!draft.trim()) return;
          onAdd(draft.trim());
          setDraft("");
        }}
      >
        <input aria-label="Nouvelle décision" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Noter un choix encore ouvert" />
        <button className="header-cta" type="submit">
          Ajouter
        </button>
      </form>
      <section className="decision-list" style={{ marginTop: 22 }}>
        {wedding.decisions.map((decision) => (
          <article className="decision-card" key={decision.id}>
            <div className="decision-card-top">
              <span className="category-tag">{decision.category}</span>
              <span className={decision.status === "Validée" ? "decision-status" : "decision-status pending"}>
                <i />
                {decision.status}
              </span>
            </div>
            <h2>{decision.title}</h2>
            <p>{decision.context}</p>
            <div className="option-line">
              <span>Options</span>
              <b>{decision.options}</b>
            </div>
            {decision.status === "À trancher" && (
              <button className="inline-action" type="button" onClick={() => onValidate(decision.id)} style={{ marginTop: 12 }}>
                <Check size={14} /> Marquer comme validée
              </button>
            )}
          </article>
        ))}
      </section>
    </>
  );
}

export function MemoryView({
  wedding,
  library,
  onField,
  onRestore,
  onScenario,
}: {
  wedding: Wedding;
  library: Library;
  onField: (patch: Partial<Wedding>, reason: string) => void;
  onRestore: (raw: string) => string | null;
  onScenario: (text: string, id: "economique" | "equilibre" | "experience") => void;
}) {
  const [story, setStory] = useState("Mariage intime de 80 invités en Provence, budget 18 000 euros, cérémonie dehors.");
  const [note, setNote] = useState<string | null>(null);
  const born = genesis(story);
  return (
    <>
      <section className="subpage-heading">
        <div>
          <h1>Mémoire</h1>
          <p>Une source par mariage. L’historique reste dans ce navigateur.</p>
        </div>
      </section>
      <div className="memory-fields">
        <label>
          Les mariés
          <input defaultValue={wedding.title} key={wedding.id + wedding.title} onBlur={(e) => onField({ title: e.target.value }, "Nom modifié")} />
        </label>
        <label>
          Date affichée
          <input defaultValue={wedding.dateLabel} key={wedding.id + wedding.dateLabel} onBlur={(e) => onField({ dateLabel: e.target.value }, "Date modifiée")} />
        </label>
        <label>
          Lieu
          <input defaultValue={wedding.place} key={wedding.id + wedding.place} onBlur={(e) => onField({ place: e.target.value }, "Lieu modifié")} />
        </label>
        <label>
          Invités prévus
          <input type="number" defaultValue={wedding.guestsTarget} key={wedding.id + String(wedding.guestsTarget)} onBlur={(e) => onField({ guestsTarget: Math.max(0, Number(e.target.value) || 0) }, "Nombre d’invités modifié")} />
        </label>
        <label>
          Enveloppe (€)
          <input type="number" defaultValue={wedding.budgetEnvelope} key={wedding.id + String(wedding.budgetEnvelope)} onBlur={(e) => onField({ budgetEnvelope: Math.max(0, Number(e.target.value) || 0) }, "Enveloppe modifiée")} />
        </label>
        <label>
          Jauge du lieu
          <input type="number" defaultValue={wedding.venueCapacity} key={`${wedding.id}-cap`} onBlur={(e) => onField({ venueCapacity: Math.max(0, Number(e.target.value) || 0) }, "Jauge modifiée")} />
        </label>
        <label className="wide-field">
          Vision
          <textarea rows={4} defaultValue={wedding.vision} key={wedding.id + wedding.vision.slice(0, 12)} onBlur={(e) => onField({ vision: e.target.value }, "Vision mise à jour")} />
        </label>
        <label className="wide-field">
          Plan B
          <input defaultValue={wedding.planB} key={wedding.id + wedding.planB} onBlur={(e) => onField({ planB: e.target.value, weatherRisk: wedding.weatherRisk === "aucun" ? "noté" : wedding.weatherRisk }, "Plan B écrit")} />
        </label>
      </div>
      <div className="capsule-field">
        <button className="header-cta" type="button" onClick={() => download(serializeLibrary(library), "aime-mariage.json")}>
          Exporter JSON
        </button>
        <label className="subtle-link">
          Restaurer une archive
          <input
            className="sr"
            type="file"
            accept="application/json"
            onChange={async (event) => {
              const file = event.target.files?.[0];
              if (!file) return;
              const error = onRestore(await file.text());
              setNote(error ?? "Archive restaurée. Le consentement IA est remis à zéro.");
            }}
          />
        </label>
      </div>
      {note && <p className="quiet-note">{note}</p>}
      <section className="view-section">
        <span className="section-kicker">CRÉER UNE UNION</span>
        <h2>Depuis une phrase</h2>
        <textarea rows={3} value={story} onChange={(e) => setStory(e.target.value)} aria-label="Phrase de départ" style={{ width: "100%", border: "1px solid #e6e6e3", padding: 12, margin: "10px 0" }} />
        <div className="chain">
          {born.fields.map((field) => (
            <span key={field.key}>
              {field.label} · {field.status} · {field.value}
            </span>
          ))}
        </div>
        <div className="feature-grid" style={{ marginTop: 16 }}>
          {born.scenarios.map((scenario) => (
            <article key={scenario.id} className="feature-card">
              <small>{scenario.title}</small>
              <strong>
                {scenario.guests} invités · {euro(scenario.budget)}
              </strong>
              <span className="feature-detail">{scenario.note}</span>
              <button className="inline-action" type="button" style={{ marginTop: 10 }} onClick={() => onScenario(story, scenario.id)}>
                Ouvrir ce scénario
              </button>
            </article>
          ))}
        </div>
        <p className="quiet-note">Le mariage de démonstration reste dans la liste. Les scénarios ne partagent pas leurs chiffres.</p>
      </section>
      <section className="view-section">
        <span className="section-kicker">JOURNAL</span>
        {wedding.journal.length === 0 && <p className="quiet-note">Pas encore de modification mémorisée.</p>}
        {wedding.journal.slice(0, 8).map((entry) => (
          <div className="decision-line" key={entry.id}>
            <span className="status-dot done" />
            <span>
              {entry.reason}
              <small>{entry.summary}</small>
            </span>
          </div>
        ))}
      </section>
    </>
  );
}

export function TeamView({
  wedding,
  consent,
  onConsent,
  onKeep,
}: {
  wedding: Wedding;
  consent: boolean;
  onConsent: (value: boolean) => void;
  onKeep: (creation: Creation) => void;
}) {
  const report = assess(wedding);
  const [kind, setKind] = useState("direction");
  const [brief, setBrief] = useState("Imagine notre mariage sur le thème du cinéma italien.");
  const [proposal, setProposal] = useState<Proposal | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function enrich() {
    const local = deterministicCreation(kind, brief, wedding);
    if (!mayInvokeModel(consent)) {
      setProposal(local);
      setMessage("Consentement refusé : aucun envoi. Voici la proposition déterministe.");
      return;
    }
    setBusy(true);
    try {
      const result = await composeCreation({ data: { consent: true, kind, brief, context: `${wedding.vision}\nMarge ${euro(report.margin)}` } });
      setProposal(result.proposal);
      setMessage(result.message);
    } catch {
      setProposal(local);
      setMessage("Service indisponible. Proposition locale conservée, rien n’a été modifié.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <section className="subpage-heading">
        <div>
          <h1>Équipe AIME</h1>
          <p>La flotte est déjà en place. Les mariés expriment un souhait. Les agents préparent. Les mariés décident. Personne n’est à recruter.</p>
        </div>
      </section>
      <FleetBoard wedding={wedding} />
      <section className="view-section">
        <span className="section-kicker">CRÉATION</span>
        <h2>Une proposition, puis votre validation</h2>
        <div className="chain">
          {CREATIVE_KINDS.map((item) => (
            <button key={item.id} type="button" className={kind === item.id ? "on" : ""} aria-pressed={kind === item.id} onClick={() => setKind(item.id)}>
              {item.label}
            </button>
          ))}
        </div>
        <textarea rows={3} value={brief} onChange={(e) => setBrief(e.target.value)} aria-label="Intention créative" style={{ width: "100%", border: "1px solid #e6e6e3", padding: 12, marginTop: 12 }} />
        <label className="checkline">
          <input type="checkbox" checked={consent} onChange={(e) => onConsent(e.target.checked)} />
          J’autorise un seul envoi de ce texte au service génératif. Il n’est pas ajouté à une mémoire distante par AIME, et rien n’est appliqué seul.
        </label>
        <button className="header-cta" type="button" disabled={busy} onClick={() => void enrich()}>
          {busy ? "En cours…" : consent ? "Demander une rédaction" : "Préparer sans IA"}
        </button>
        {message && <p className="quiet-note">{message}</p>}
        {proposal && (
          <article className="memory-quote" style={{ marginTop: 16 }}>
            <span className="section-kicker">{proposal.palette}</span>
            <h2>{proposal.title}</h2>
            <p>{proposal.body}</p>
            {proposal.constraints.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <button
              className="inline-action"
              type="button"
              onClick={() =>
                onKeep({
                  id: `crea-${Date.now()}`,
                  kind: proposal.kind,
                  title: proposal.title,
                  body: proposal.body,
                  palette: proposal.palette,
                  status: "retenu",
                  source: consent && message.includes("rédigée") ? "génératif" : "déterministe",
                })
              }
            >
              Retenir dans la mémoire
            </button>
          </article>
        )}
      </section>
      <section className="view-section">
        <span className="section-kicker">CYCLE</span>
        {wedding.calcLog.slice(0, 8).map((line) => (
          <div className="decision-line" key={line.id}>
            <span className="status-dot done" />
            <span>
              {line.step}
              <small>{line.detail}</small>
            </span>
          </div>
        ))}
        {wedding.calcLog.length === 0 && <p className="quiet-note">Le cycle s’écrira à la prochaine modification.</p>}
      </section>
    </>
  );
}

function download(data: string, name: string) {
  const url = URL.createObjectURL(new Blob([data], { type: "application/json" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 800);
}
