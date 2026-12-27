import { Why } from "./Why";
import { CLAIMS, COGNITION, UNION_KINDS, auditFleet } from "@/lib/wedding/trust";
import { OPS } from "@/lib/wedding/ops";

export function ConfianceView() {
  const audit = auditFleet(OPS);
  return (
    <article className="manifesto">
      <p className="section-kicker">AIME® UNION</p>
      <h1>La confiance se construit.</h1>
      <p>Libres de nous unir. Protégés pour construire. Cette page ne contient aucune donnée personnelle.</p>
      <section>
        <h2>Fonctionnement</h2>
        <p>Le mariage de Camille et Gabriel est la première expérience complète. Union est le nom du produit. Chaque relation garde son nom juridique : un mariage reste un mariage, un brouillon reste un brouillon.</p>
        <p>{audit.registered} fiches d’agents. {audit.deterministic} lectures déterministes. {audit.partial} partielles. {audit.external} dépendantes d’un service absent. {audit.generative} actions génératives automatiques. Ce dernier chiffre est zéro.</p>
      </section>
      <section>
        <h2>Sources et limites</h2>
        {CLAIMS.map((item) => (
          <article key={item.id}>
            <strong>{item.producer}</strong>
            <p>{item.limits}</p>
            <Why item={item} />
          </article>
        ))}
      </section>
      <section>
        <h2>Unions préparées, pas ouvertes</h2>
        <ul>
          {UNION_KINDS.map(([id, label, state]) => (
            <li key={id}>{label} · {state === "experience" ? "expérience en cours" : "non développée"}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Moteur</h2>
        <ul>
          {COGNITION.map(([id, label, live]) => (
            <li key={id}>{label} · {live ? "relié au moteur" : "pas encore une capacité"}</li>
          ))}
        </ul>
        <p>Créer un texte génératif exige un accord séparé, et n’est pas lancé seul. Rechercher dans des sources externes n’est pas branché.</p>
      </section>
      <section>
        <h2>Personnes, agents, correction</h2>
        <p>Les agents préparent. Ils ne signent pas, n’envoient pas, et ne jugent personne. Matthieu Lecointre coordonne les accès. Il ne lit pas les notes privées.</p>
        <p>Une information fausse se corrige dans l’outil, ou se conteste en la laissant au statut « contesté ». Aucun tribunal n’est saisi depuis ici.</p>
        <p>Prestataires : identité déclarée, disponibilité déclarée, participation seulement suggérée. Une offre du fondateur est nommée et n’est pas mieux notée. Aucun avis n’est importé.</p>
        <p>L’accessibilité vise les WCAG 2.2 niveau AA et examine le RGAA 4. Aucune conformité n’est certifiée. Un réglage d’interface n’est pas un dossier médical. Une absence de réaction n’est pas un consentement.</p>
      </section>
    </article>
  );
}
