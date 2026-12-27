import { useState } from "react";
import { AgentIcon } from "./AgentIcon";
import { survey } from "@/lib/wedding/ops";
import { LAW, PARTNERS, askConsult, civilOf, exportDossier, grantShare, regimeStatement, revokeShare, sourceUsable, visibleCivil, withAppointment, withPiece, withRegime, writePrivate, type Viewer } from "@/lib/wedding/civil";
import type { CivilPieceStatus, RegimeId, Wedding } from "@/lib/wedding/types";

const SPACES = [
  ["preparer", "Préparer notre mariage civil"],
  ["droits", "Comprendre nos droits"],
  ["regime", "Choisir notre régime matrimonial"],
  ["patrimoine", "Organiser notre patrimoine"],
  ["assistance", "Assistance juridique"],
  ["evolution", "Évolution de notre situation"],
] as const;

const REGIMES: { id: RegimeId; label: string }[] = [
  { id: "non_indique", label: "Pas encore indiqué" },
  { id: "legal", label: "Communauté réduite aux acquêts" },
  { id: "separation", label: "Séparation de biens" },
  { id: "amenagee", label: "Communauté d’acquêts aménagée" },
  { id: "universelle", label: "Communauté universelle" },
  { id: "participation", label: "Participation aux acquêts" },
];

export function CivilView({
  wedding,
  onShared,
  onPrivate,
}: {
  wedding: Wedding;
  onShared: (recipe: (current: Wedding) => Wedding, reason: string) => void;
  onPrivate: (recipe: (current: Wedding) => Wedding) => void;
}) {
  const [space, setSpace] = useState<(typeof SPACES)[number][0]>("preparer");
  const [viewer, setViewer] = useState<Viewer>("a");
  const [note, setNote] = useState("");
  const file = civilOf(wedding);
  const shown = visibleCivil(file, viewer);
  const statement = regimeStatement(file.regime);
  const agents = survey(wedding).filter((agent) => agent.pole === "civil");
  const applicable = file.pieces.filter((piece) => piece.status !== "non requis");
  const ready = applicable.filter((piece) => piece.status === "préparé" || piece.status === "à confirmer").length;

  function download() {
    const text = exportDossier(wedding);
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "dossier-preparatoire.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 800);
  }

  return (
    <>
      <section className="subpage-heading">
        <div>
          <h1>Vie civile</h1>
          <p>Un dossier préparatoire. La mairie, le notaire et l’avocat ne sont pas connectés. Rien ici n’est un acte.</p>
        </div>
      </section>
      <div className="chain">
        {SPACES.map(([id, label]) => (
          <button key={id} type="button" className={space === id ? "on" : ""} aria-pressed={space === id} onClick={() => setSpace(id)}>
            {label}
          </button>
        ))}
      </div>
      <p className="quiet-note">Lecture de démonstration : {viewer === "president" ? "président" : viewer === "agent" ? "agent" : `personne ${viewer.toUpperCase()}`}. Ce sélecteur n’est pas une authentification.</p>
      <div className="chain">
        {(["a", "b", "president", "agent"] as const).map((id) => (
          <button key={id} type="button" className={viewer === id ? "on" : ""} onClick={() => setViewer(id)}>{id === "president" ? "Président" : id === "agent" ? "Agent" : `Personne ${id.toUpperCase()}`}</button>
        ))}
      </div>

      {space === "preparer" && (
        <section className="view-section">
          <span className="section-kicker">PIÈCES</span>
          <h2>{ready} sur {applicable.length} suivies</h2>
          {(file.pieces).map((piece) => (
            <article key={piece.id} className="decision-line">
              <span>
                {piece.label}
                <small>{piece.kind} · {piece.status}</small>
              </span>
              <select aria-label={piece.label} value={piece.status} onChange={(event) => onShared((current) => withPiece(current, piece.id, event.target.value as CivilPieceStatus), "Liste civile préparatoire mise à jour")}>
                {(["manquant", "préparé", "à confirmer", "non requis"] as const).map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </article>
          ))}
          <label className="money-input">Rendez-vous noté
            <input aria-label="Rendez-vous" value={file.appointment} onChange={(event) => onShared((current) => withAppointment(current, event.target.value), "Rendez-vous civil noté")} />
          </label>
          <button className="header-cta" type="button" onClick={download}>Exporter le dossier préparatoire</button>
        </section>
      )}

      {space === "droits" && (
        <section className="view-section">
          <span className="section-kicker">SOURCES</span>
          {LAW.map((entry) => {
            const usable = sourceUsable(entry);
            return (
              <article key={entry.id} className="decision-card">
                <h2>{entry.title}</h2>
                <p>{usable ? entry.statement : "Conclusion suspendue : source trop ancienne ou incomplète."}</p>
                <p className="feature-detail">{entry.articles} · {entry.jurisdiction} · fiche ou instrument du {entry.pageVerified} · relu le {entry.checked}</p>
                <p className="feature-detail">Information générale. Ni simulation juridique, ni conseil, ni acte authentique.</p>
                <a href={entry.url}>{entry.publisher}</a>
              </article>
            );
          })}
        </section>
      )}

      {space === "regime" && (
        <section className="view-section">
          <span className="section-kicker">RÉGIME</span>
          <div className="chain">
            {REGIMES.map((item) => (
              <button key={item.id} type="button" className={file.regime === item.id ? "on" : ""} onClick={() => onShared((current) => withRegime(current, item.id), "Indication de régime, sans effet juridique")}>{item.label}</button>
            ))}
          </div>
          <p>{statement.text}</p>
        </section>
      )}

      {space === "patrimoine" && (
        <section className="view-section">
          <h2>Aucun inventaire</h2>
          <p>Les biens ne sont pas estimés ici. Un contrat, s’il est souhaité, se prépare avec un notaire. Les contrats de prestataires du mariage restent dans Prestataires.</p>
        </section>
      )}

      {space === "assistance" && (
        <section className="view-section">
          <h2>Consultation individuelle</h2>
          <p>La demande reste dans la mémoire de la personne qui la prépare. Elle n’est pas copiée dans le journal commun.</p>
          {(viewer === "a" || viewer === "b") && (
            <>
              <textarea rows={3} value={note} onChange={(event) => setNote(event.target.value)} aria-label="Note privée" style={{ width: "100%", border: "1px solid #e6e6e3", padding: 12 }} />
              <button type="button" className="header-cta" onClick={() => { if (!note.trim()) return; onPrivate((current) => writePrivate(current, viewer, note.trim())); setNote(""); }}>Garder la note pour cette personne</button>
              <button type="button" className="inline-action" onClick={() => onPrivate((current) => askConsult(current, viewer, false))}>Préparer une consultation</button>
              <button type="button" className="inline-action" onClick={() => onPrivate((current) => askConsult(current, viewer, true))}>Signaler une contrainte, sans médiation</button>
            </>
          )}
          {viewer !== "a" && viewer !== "b" && <p className="quiet-note">Le président et les agents ne lisent pas cet espace.</p>}
          {shown.consult && <p>{shown.consult.violence ? "Médiation refusée. La demande n’est visible que par cette personne." : "Consultation préparée. Aucun professionnel n’est contacté. La médiation n’est pas imposée."}</p>}
          {shown.notes.map((item) => <p key={item}>{item}</p>)}
          <h2>Partager une note, puis revenir en arrière</h2>
          {(viewer === "a" || viewer === "b") && <button type="button" className="inline-action" onClick={() => onPrivate((current) => grantShare(current, viewer, "notes"))}>Partager les notes avec l’autre personne</button>}
          {(file.shares).filter((share) => !share.revoked).map((share) => (
            <button key={share.id} type="button" className="inline-action" onClick={() => onPrivate((current) => revokeShare(current, share.id))}>Révoquer {share.id}</button>
          ))}
        </section>
      )}

      {space === "evolution" && (
        <section className="view-section">
          <h2>Ce qui est commun</h2>
          <p>Régime indiqué : {shown.regime}. Rendez-vous : {shown.appointment || "aucun"}.</p>
          <p>Les demandes privées de l’autre personne ne figurent pas ici.</p>
          <div className="fleet-grid">
            {agents.map((agent) => (
              <article key={agent.id} className="fleet-mark">
                <AgentIcon id={agent.id} title={agent.title} size={48} status={agent.status} />
                <span>{agent.title}</span>
                <small>{agent.result}</small>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="view-section">
        <span className="section-kicker">CONNEXIONS FUTURES</span>
        {PARTNERS.map((partner) => (
          <p key={partner.id}>{partner.label} · {partner.state}</p>
        ))}
      </section>
    </>
  );
}
