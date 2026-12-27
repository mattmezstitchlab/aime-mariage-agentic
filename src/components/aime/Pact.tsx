import { useState } from "react";
import { AgentIcon } from "./AgentIcon";
import { BondStory } from "./BondStory";
import { PRINCIPLES, TEMPLATES, acceptDraft, blankBond, completeness, draftOf, endBond, explainChange, foresee, officialStatus, revise, supervisionText, type Bond, type WorkDoc } from "@/lib/wedding/foundation";
import type { Wedding } from "@/lib/wedding/types";

const SCENARIOS = ["budget", "prestataire", "separation", "partenariat", "revenus", "logement", "enfants", "transmission", "ressource", "annulation"] as const;

export function PactView({ wedding }: { wedding: Wedding }) {
  const [id, setId] = useState(PRINCIPLES[0].id);
  const [detail, setDetail] = useState(false);
  const [violence, setViolence] = useState(false);
  const [scenario, setScenario] = useState<(typeof SCENARIOS)[number]>("budget");
  const [bond, setBond] = useState<Bond>(() =>
    blankBond("partenariat", "Projet commun fictif entre deux ateliers.", [
      { id: "atelier-nord", name: "Atelier Nord" },
      { id: "atelier-sud", name: "Atelier Sud" },
    ], true),
  );
  const [doc, setDoc] = useState<WorkDoc>(() => draftOf("partenariat", ["Atelier Nord", "Atelier Sud"]));
  const [blocked, setBlocked] = useState("");
  const principle = PRINCIPLES.find((item) => item.id === id) ?? PRINCIPLES[0];
  const forecast = foresee(wedding, scenario, { violence });
  const score = completeness(doc);

  return (
    <article className="manifesto">
      <p className="section-kicker">PACTE AIME®</p>
      <h1>Treize principes, un cadran blanc.</h1>
      <p>Charte éthique, préparation contractuelle et droits déjà publiés restent trois choses différentes. Rien ici n’est signé.</p>
      <div className="pact-dial">
        {PRINCIPLES.map((item, index) => {
          const angle = (index / PRINCIPLES.length) * Math.PI * 2 - Math.PI / 2;
          const left = `${Math.round((50 + Math.cos(angle) * 38) * 10) / 10}%`;
          const top = `${Math.round((50 + Math.sin(angle) * 38) * 10) / 10}%`;
          return (
            <button key={item.id} type="button" className="ds-node" style={{ left, top }} aria-pressed={item.id === id} aria-label={item.title} onClick={() => setId(item.id)}>
              <AgentIcon id={item.agent} title={item.title} size={48} status={item.id === id ? "mobilise" : "disponible"} />
            </button>
          );
        })}
      </div>
      <section className="decision-card">
        <span className="section-kicker">{principle.n} · {principle.level}</span>
        <h2>{principle.title}</h2>
        <p>{principle.definition}</p>
        {detail && (
          <>
            <p>Objectif : {principle.aim}</p>
            <p>Droits : {principle.rights}</p>
            <p>Responsabilités : {principle.duties}</p>
            <p>Exemple : {principle.example}</p>
            <p>Risque : {principle.risks}</p>
            <p>Protection : {principle.protection}</p>
            <p>Démarche : {principle.steps}</p>
            <p>Agent : {principle.agent}. Il ne juge personne.</p>
          </>
        )}
        <p className="feature-detail">{principle.source}</p>
        {principle.url && <a href={principle.url}>Source</a>}
        <button type="button" className="inline-action" onClick={() => setDetail((value) => !value)}>{detail ? "Lecture simple" : "Lecture détaillée"}</button>
      </section>

      <section>
        <h2>Prévention</h2>
        <p>Hypothèse, pas certitude. {forecast.now} {forecast.event} {forecast.consequences}</p>
        <div className="chain">
          {SCENARIOS.map((item) => (
            <button key={item} type="button" className={scenario === item ? "on" : ""} onClick={() => setScenario(item)}>{item}</button>
          ))}
        </div>
        <label className="checkline">
          <input type="checkbox" checked={violence} onChange={(event) => setViolence(event.target.checked)} />
          Une contrainte est indiquée. Aucune médiation ne sera proposée.
        </label>
        <p>Manques : {forecast.missing.join(" ") || "aucun manque supplémentaire sur ce scénario."}</p>
        <p>Suites : {forecast.solutions.join(" ")}</p>
        <p>Humain : {forecast.human.join(" ")}</p>
      </section>

      <section>
        <h2>Deux capsules</h2>
        <p>Le mariage entre entreprises est une image. Atelier Nord et Atelier Sud sont fictifs. Chacun garde son nom.</p>
        <BondStory />
        <p>{bond.object} {bond.ended ? "Lien terminé dans l’outil." : "Lien ouvert, non signé."} {bond.participants.map((item) => item.name).join(" · ")}</p>
        <button type="button" className="header-cta" onClick={() => setBond(endBond(bond))}>Terminer ce lien fictif</button>
      </section>

      <section>
        <h2>Mes engagements</h2>
        <p>{doc.template}, version {doc.version}, statut {doc.status}. Complétude {score.done}/{score.total}. {score.missing.length ? `Manque : ${score.missing.join(", ")}.` : "Champs suivis remplis."}</p>
        <label className="money-input">Objet
          <input aria-label="Objet du document" value={doc.object} onChange={(event) => setDoc({ ...doc, object: event.target.value })} />
        </label>
        <div className="chain">
          {TEMPLATES.map(([key, label]) => (
            <button key={key} type="button" onClick={() => { setDoc(draftOf(key, ["Atelier Nord", "Atelier Sud"])); setBlocked(""); }}>{label}</button>
          ))}
        </div>
        <button type="button" className="inline-action" onClick={() => setDoc(revise(doc, "La durée reste à écrire. Rien n’est envoyé."))}>Nouvelle version</button>
        <button type="button" className="inline-action" onClick={() => { const result = acceptDraft(doc); setDoc(result.doc); setBlocked(result.blocked ?? ""); }}>Accepter dans l’outil</button>
        <button type="button" className="inline-action" onClick={() => setBlocked(officialStatus("signe").reason)}>Marquer signé</button>
        {blocked && <p>{blocked}</p>}
        <p>{explainChange(doc)}</p>
      </section>

      <section>
        <h2>Gouvernance</h2>
        <p>{supervisionText(wedding)}</p>
        <p className="feature-detail">Matthieu Lecointre coordonne les accès initiaux. La présidence ne lit pas les consultations ni les notes privées. Une délégation, si elle existe un jour, devra être explicite et révocable.</p>
      </section>
    </article>
  );
}
