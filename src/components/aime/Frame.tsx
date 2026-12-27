import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check, X } from "lucide-react";
import { activeWedding, useWedding } from "@/lib/wedding/store";
import { assess, DOMAIN_LABEL, euro, parseIntent, replyToVendor, simulate } from "@/lib/wedding/engine";
import { cooperate, type FleetEvent } from "@/lib/wedding/ops";
import type { DemoActor } from "@/lib/wedding/access";
import type { Simulation } from "@/lib/wedding/types";
import { FinancesView, MissionBoard } from "./Agency";
import { Dial } from "./Dial";
import { BudgetView, DecisionsView, MemoryView, OrganisationView, ProjectView, TeamView, VendorsView } from "./Views";
import { CivilView } from "./Civil";
import { AccessButton } from "./AccessPanel";
import { ConfianceView } from "./Confiance";
import { InclusionView } from "./Inclusion";
import { DesignSystemView } from "./DesignSystem";
import { ManifestoView } from "./Manifesto";
import { PactView } from "./Pact";

const NAV = [
  { to: "/", label: "Projet" },
  { to: "/budget", label: "Budget" },
  { to: "/organisation", label: "Organisation" },
  { to: "/prestataires", label: "Prestataires" },
  { to: "/finances", label: "Finances" },
  { to: "/decisions", label: "Décisions" },
  { to: "/memoire", label: "Mémoire" },
  { to: "/equipe", label: "Équipe AIME" },
  { to: "/vie-civile", label: "Vie civile" },
] as const;

type View = "projet" | "budget" | "organisation" | "prestataires" | "finances" | "decisions" | "memoire" | "equipe" | "cadran" | "civile" | "design" | "manifeste" | "pacte" | "confiance" | "inclusion";

const photos = ["/images/provence-gallery-main.jpg", "/images/provence-ceremony.jpg", "/images/provence-garden.jpg", "/images/provence-reception.png"];

export function Frame({ view }: { view: View }) {
  const library = useWedding((s) => s.library);
  const hydrate = useWedding((s) => s.hydrate);
  const setActive = useWedding((s) => s.setActive);
  const setConsent = useWedding((s) => s.setConsent);
  const patch = useWedding((s) => s.patch);
  const patchSilent = useWedding((s) => s.patchSilent);
  const applyHypothesis = useWedding((s) => s.applyHypothesis);
  const addCreation = useWedding((s) => s.addCreation);
  const createScenario = useWedding((s) => s.createScenario);
  const resetDemo = useWedding((s) => s.resetDemo);
  const restore = useWedding((s) => s.restore);
  const wedding = activeWedding(library);
  const [panel, setPanel] = useState<"ai" | "plus" | "me" | null>(null);
  const [intent, setIntent] = useState("");
  const [sim, setSim] = useState<Simulation | null>(null);
  const [toast, setToast] = useState("");
  const [photo, setPhoto] = useState<number | null>(null);
  const [actor, setActor] = useState<DemoActor>("maries");
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    hydrate();
  }, [hydrate]);
  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(""), 2800);
    return () => window.clearTimeout(id);
  }, [toast]);
  useEffect(() => {
    if (photo === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPhoto(null);
      if (event.key === "ArrowRight") setPhoto((i) => (i === null ? 0 : (i + 1) % photos.length));
      if (event.key === "ArrowLeft") setPhoto((i) => (i === null ? 0 : (i + photos.length - 1) % photos.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [photo]);

  function onIntent(event: React.FormEvent) {
    event.preventDefault();
    const parsed = parseIntent(intent, wedding);
    if (parsed.kind === "simulate") {
      setSim(simulate(wedding, parsed.hypothesis, parsed.label));
      setBeat(0);
      setPanel("plus");
      return;
    }
    if (parsed.kind === "create") {
      setIntent(parsed.theme);
      setPanel("ai");
      setToast("Intention créative prête dans Équipe AIME. Rien n’a été envoyé.");
      return;
    }
    setPanel("ai");
  }

  const report = assess(wedding);

  return (
    <div className="aime-page">
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <header className="site-header">
        <Link className="wordmark" to="/" aria-label="AIME, accueil">
          <span className="wordmark-script">a.</span>
          <span className="wordmark-name">
            AIME<small>UNION</small>
          </span>
        </Link>
        <nav className="site-nav" aria-label="Navigation du projet">
          {NAV.map((item) => (
            <Link key={item.to} to={item.to} className="site-nav-link" activeProps={{ className: "site-nav-link selected" }} activeOptions={{ exact: true }}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <select className="wedding-switch" aria-label="Union ouverte" value={library.activeId} onChange={(e) => setActive(e.target.value)}>
            {library.weddings.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>
          <button className="header-reset" type="button" onClick={() => { resetDemo(); setSim(null); setToast("Exemple restauré"); }}>
            Réinitialiser l’exemple
          </button>
        </div>
      </header>
      <main id="contenu" className="main-content">
        <div className="eyebrow-row">
          <span>{eyebrow(view)}</span>
          <span className="eyebrow-rule" />
          <span className="save-indicator">
            <i /> Enregistré sur cet appareil
          </span>
        </div>
        <section className="capsule" aria-label="Capsule AIME">
          <div className="capsule-bar">
            <button className="capsule-end" type="button" aria-expanded={panel === "ai"} onClick={() => setPanel(panel === "ai" ? null : "ai")}>
              <span className="capsule-sig">AI</span>
              <small>Spécialistes</small>
            </button>
            <button className="capsule-plus" type="button" aria-label="Orchestration" aria-expanded={panel === "plus"} onClick={() => setPanel(panel === "plus" ? null : "plus")}>
              <Rosace />
            </button>
            <button className="capsule-end right" type="button" aria-expanded={panel === "me"} onClick={() => setPanel(panel === "me" ? null : "me")}>
              <span className="capsule-sig">ME</span>
              <small>Mémoire</small>
            </button>
          </div>
          <form className="capsule-field" onSubmit={onIntent}>
            <input
              aria-label="Intention"
              value={intent}
              onChange={(e) => setIntent(e.target.value)}
              placeholder="Exprimez une intention — inviter, réduire, imaginer, décaler…"
            />
            <button className="header-cta" type="submit">
              Relier
            </button>
          </form>
          {panel === "ai" && (
            <div className="capsule-panel capsule-grid">
              {(Object.keys(report.specialists) as (keyof typeof report.specialists)[]).map((id) => (
                <article key={id}>
                  <span className="section-kicker">{id}</span>
                  <h2 style={{ fontSize: 18, fontWeight: 500, margin: "6px 0" }}>{report.specialists[id].finding}</h2>
                  <p className="quiet-note" style={{ display: "block" }}>
                    {report.specialists[id].evidence}
                  </p>
                </article>
              ))}
              <p className="quiet-note">La flotte est déjà en place. Priorité : {report.alerts[0]?.next ?? "Aucune action urgente."}</p>
            </div>
          )}
          {panel === "me" && (
            <div className="capsule-panel">
              <h2 style={{ fontWeight: 500, marginTop: 0 }}>{wedding.title}</h2>
              <p>
                {wedding.dateLabel} · {wedding.place} · {wedding.guestsTarget} invités
              </p>
              <p className="quiet-note" style={{ display: "block" }}>
                {wedding.vision}
              </p>
              <Link className="subtle-link" to="/memoire">
                Ouvrir la mémoire
              </Link>
            </div>
          )}
          {panel === "plus" && (
            <div className="capsule-panel">
              <div className="section-title-row">
                <div>
                  <span className="section-kicker">ORCHESTRATION</span>
                  <h2 style={{ marginTop: 6 }}>{sim ? sim.label : "En attente d’une intention"}</h2>
                </div>
                <Link className="subtle-link" to="/cadran">
                  Voir dans le cadran
                </Link>
              </div>
              {sim ? (
                <>
                  <div className="sim-metrics">
                    <div>
                      <small>Repas</small>
                      <b>
                        {sim.before.meals} → {sim.after.meals}
                      </b>
                    </div>
                    <div>
                      <small>Traiteur</small>
                      <b>
                        {euro(sim.before.catering)} → {euro(sim.after.catering)}
                      </b>
                    </div>
                    <div>
                      <small>Places</small>
                      <b>
                        {sim.before.seats} → {sim.after.seats}
                      </b>
                    </div>
                    <div>
                      <small>Marge</small>
                      <b>
                        {euro(sim.before.margin)} → {euro(sim.after.margin)}
                      </b>
                    </div>
                  </div>
                  <p>{cooperate(wedding, sim.draft, eventOf(sim.hypothesis.type)).headline}</p>
                  <div className="chain">
                    {sim.chain.map((id) => (
                      <span className="on" key={id}>
                        {DOMAIN_LABEL[id]}
                      </span>
                    ))}
                  </div>
                  <Replay beats={[...sim.chain.map((id) => `Domaine relié : ${DOMAIN_LABEL[id]}`), ...sim.assumptions.map((line) => `Hypothèse : ${line}`), ...sim.missing.map((line) => `Manque : ${line}`), ...sim.solutions.map((solution) => `Conséquence : ${solution.title}`)]} beat={beat} onBeat={setBeat} />
                  {sim.assumptions.map((line) => (
                    <p className="quiet-note" key={line} style={{ display: "block" }}>
                      Hypothèse · {line}
                    </p>
                  ))}
                  {sim.missing.map((line) => (
                    <p className="quiet-note" key={line} style={{ display: "block" }}>
                      Donnée manquante · {line}
                    </p>
                  ))}
                  {sim.solutions.map((solution) => (
                    <article className="solution" key={solution.id}>
                      <div>
                        <strong>{solution.title}</strong>
                        <p>
                          {solution.summary} {solution.humanNote}. {solution.preference}.
                        </p>
                      </div>
                      <span>{solution.costDelta === 0 ? "Coût inchangé" : euro(solution.costDelta)}</span>
                      <span className="quiet-note">{solution.timeNote}</span>
                    </article>
                  ))}
                  <div className="capsule-field">
                    <button
                      className="header-cta"
                      type="button"
                      onClick={() => {
                        applyHypothesis(sim.hypothesis, sim.label);
                        setToast("Simulation retenue dans cette union. Aucun tiers n’a été contacté.");
                        setSim(null);
                      }}
                    >
                      Retenir
                    </button>
                    <button className="modal-secondary" type="button" onClick={() => setSim(null)}>
                      Abandonner
                    </button>
                    {sim.hypothesis.type === "guests" && (
                      <label className="quiet-note">
                        Ajuster
                        <input
                          aria-label="Nombre d’invités simulé"
                          type="number"
                          defaultValue={sim.hypothesis.value}
                          key={sim.hypothesis.value}
                          onBlur={(event) => {
                            const value = Math.max(0, Number(event.target.value) || 0);
                            setSim(simulate(wedding, { type: "guests", value }));
                          }}
                        />
                      </label>
                    )}
                  </div>
                </>
              ) : (
                <p className="quiet-note">Essayez « Nous souhaitons inviter 20 personnes supplémentaires » ou « Comment réduire notre budget de 3 000 € ? ».</p>
              )}
            </div>
          )}
        </section>
        {view === "projet" && <ProjectView wedding={wedding} onPhoto={setPhoto} />}
        {view === "budget" && (
          <BudgetView
            wedding={wedding}
            onExpense={(id, key, value) =>
              patch((current) => ({ ...current, expenses: current.expenses.map((e) => (e.id === id ? { ...e, [key]: value } : e)) }), "Poste budgétaire ajusté")
            }
          />
        )}
        {view === "organisation" && (
          <OrganisationView wedding={wedding} onToggle={(id) => patch((current) => ({ ...current, tasks: current.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) }), "Tâche mise à jour")} />
        )}
        {view === "prestataires" && (
          <>
            <VendorsView
              wedding={wedding}
              onReply={(id, reply) => {
                const vendor = wedding.vendors.find((item) => item.id === id);
                patch((current) => replyToVendor(current, id, reply), reply === "acceptée" ? `Participation acceptée · ${vendor?.role ?? "prestataire"}` : `Participation refusée · ${vendor?.role ?? "prestataire"}`);
              }}
            />
            <MissionBoard wedding={wedding} actor={actor} onActor={setActor} onChange={patch} onNote={setToast} />
          </>
        )}
        {view === "finances" && <FinancesView wedding={wedding} actor={actor} onActor={setActor} onChange={patch} onNote={setToast} />}
        {view === "decisions" && (
          <DecisionsView
            wedding={wedding}
            onValidate={(id) => patch((current) => ({ ...current, decisions: current.decisions.map((d) => (d.id === id ? { ...d, status: "Validée", date: "Aujourd’hui" } : d)) }), "Décision validée")}
            onAdd={(title) =>
              patch(
                (current) => ({
                  ...current,
                  decisions: [{ id: `d-${Date.now()}`, title, category: "À classer", date: "À décider", status: "À trancher", context: "Contexte à compléter.", options: "À compléter" }, ...current.decisions],
                }),
                "Décision ajoutée",
              )
            }
          />
        )}
        {view === "memoire" && (
          <MemoryView
            wedding={wedding}
            library={library}
            onField={(partial, reason) => {
              if (typeof partial.guestsTarget === "number" && Object.keys(partial).length === 1) {
                applyHypothesis({ type: "guests", value: partial.guestsTarget }, reason);
                return;
              }
              patch((current) => ({ ...current, ...partial }), reason);
            }}
            onRestore={restore}
            onScenario={createScenario}
          />
        )}
        {view === "equipe" && <TeamView wedding={wedding} consent={library.consent} onConsent={setConsent} onKeep={addCreation} />}
        {view === "civile" && <CivilView wedding={wedding} onShared={patch} onPrivate={patchSilent} />}
        {view === "design" && <DesignSystemView />}
        {view === "manifeste" && <ManifestoView />}
        {view === "pacte" && <PactView wedding={wedding} />}
        {view === "confiance" && <ConfianceView />}
        {view === "inclusion" && <InclusionView />}
        {view === "cadran" && <Dial wedding={wedding} sim={sim} />}
        <footer className="site-footer">
          <span>
            AIME <i>·</i> Libres de nous unir. Protégés pour construire.
          </span>
          <span>Démonstration locale · <Link to="/accessibilite-inclusion">Accessibilité</Link> · <Link to="/manifeste">Manifeste</Link> · <Link to="/pacte">Pacte</Link> · <Link to="/confiance">Confiance</Link> · <Link to="/design-system">Design system</Link></span>
        </footer>
      </main>
      <AccessButton />
      {toast && (
        <div className="toast" role="status">
          <Check size={16} />
          {toast}
          <button type="button" aria-label="Fermer" onClick={() => setToast("")}>
            <X size={14} />
          </button>
        </div>
      )}
      {photo !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo">
          <button className="lightbox-close" type="button" onClick={() => setPhoto(null)} aria-label="Fermer">
            <X size={16} />
          </button>
          <img src={photos[photo]} alt="" />
        </div>
      )}
    </div>
  );
}

function Replay({ beats, beat, onBeat }: { beats: string[]; beat: number; onBeat: (value: number) => void }) {
  if (!beats.length) return null;
  const index = Math.min(beat, beats.length - 1);
  return (
    <div>
      <p>{beats[index]}</p>
      <div className="chain">
        <button type="button" onClick={() => onBeat(0)}>Rejouer</button>
        <button type="button" onClick={() => onBeat(Math.max(0, index - 1))}>Reculer</button>
        <button type="button" onClick={() => onBeat(Math.min(beats.length - 1, index + 1))}>Avancer</button>
      </div>
      <p className="quiet-note">Étape {index + 1} sur {beats.length}. Le film relit le calcul déjà fait.</p>
    </div>
  );
}

function eventOf(type: Simulation["hypothesis"]["type"]): FleetEvent {
  if (type === "guests") return "invites";
  if (type === "budget") return "budget";
  if (type === "delay") return "date";
  if (type === "vendor") return "refus";
  return "imprevu";
}

function eyebrow(view: View) {
  if (view === "budget") return "Les chiffres du projet";
  if (view === "organisation") return "Le plan relié";
  if (view === "prestataires") return "Les participations suggérées";
  if (view === "finances") return "Les flux, séparés";
  if (view === "decisions") return "Le journal des choix";
  if (view === "memoire") return "La mémoire de l’union";
  if (view === "equipe") return "La flotte déjà en place";
  if (view === "cadran") return "Lecture circulaire";
  if (view === "civile") return "Le dossier préparatoire";
  if (view === "design") return "Le système de signes";
  if (view === "manifeste") return "Le texte fondateur";
  if (view === "pacte") return "Les treize principes";
  if (view === "confiance") return "Ce qui est établi, et ce qui ne l’est pas";
  if (view === "inclusion") return "Exprimer sa volonté";
  return "Le projet en un regard";
}

function Rosace() {
  const colors = ["#7ec8c3", "#7eb6e6", "#b7a6e3", "#e3a8c4"];
  const round = (value: number) => Math.round(value * 100) / 100;
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        return <circle key={i} cx={round(40 + Math.cos(angle) * 12)} cy={round(40 + Math.sin(angle) * 12)} r="14" fill="none" stroke={colors[i % 4]} strokeWidth="0.7" />;
      })}
      <path d="M40 28 v24 M28 40 h24" stroke="#101010" strokeWidth="1.2" />
    </svg>
  );
}
