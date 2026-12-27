import { Why } from "./Why";
import { CLAIMS } from "@/lib/wedding/trust";
import { ORIGIN } from "@/lib/wedding/foundation";

export function ManifestoView() {
  return (
    <article className="manifesto">
      <p className="section-kicker">LE MONDE AIME®</p>
      <h1>À l’origine, nous étions déjà liés.</h1>
      <p className="manifesto-lead">Une origine commune. Des milliards d’identités. Une infinité de connexions.</p>
      <svg className="manifesto-line" viewBox="0 0 800 40" aria-hidden="true">
        <line x1="0" y1="20" x2="800" y2="20" stroke="#111" strokeWidth="0.4" />
        <circle cx="80" cy="20" r="3" fill="none" stroke="#111" />
        <circle cx="400" cy="20" r="3" fill="none" stroke="#111" />
        <circle cx="720" cy="20" r="3" fill="none" stroke="#111" />
      </svg>
      <section>
        <p>Avant les frontières, avant les institutions, avant les contrats, avant même que l’humanité ne donne un nom à ses unions, nous partagions déjà une histoire commune.</p>
        <p>Une origine africaine. Une mémoire collective. Une humanité profondément reliée.</p>
        <p>Nous avons inventé les contrats pour organiser nos liens. Les institutions pour protéger nos droits. Les entreprises pour construire ensemble. Les associations pour défendre des convictions communes.</p>
        <p>Et si nous utilisions aujourd’hui l’intelligence artificielle pour préserver ce qui nous relie depuis toujours ?</p>
      </section>
      <section className="manifesto-source">
        <span className="section-kicker">CONNAISSANCE SCIENTIFIQUE</span>
        <h2>{ORIGIN.science.title}</h2>
        <p>{ORIGIN.science.statement}</p>
        <p>
          <a href={ORIGIN.science.url}>{ORIGIN.science.citation}</a>
        </p>
        <Why item={CLAIMS[0]} />
        <h2>{ORIGIN.vocabulary.title}</h2>
        <p>{ORIGIN.vocabulary.statement}</p>
      </section>
      <section>
        <span className="section-kicker">RÉCIT</span>
        <h2>{ORIGIN.story.title}</h2>
        <p>{ORIGIN.story.statement}</p>
      </section>
      <section>
        <h2>Construire ensemble. Rester libre.</h2>
        <p>Nous croyons que chacun doit pouvoir s’engager sans se perdre, contribuer sans être exploité, aimer sans renoncer à ses droits et entreprendre sans compromettre son avenir.</p>
        <p>Nous croyons qu’un engagement devrait protéger toutes les personnes qui le composent, y compris les plus vulnérables et les générations futures.</p>
        <p>Nous croyons également qu’une relation peut prendre fin sans que tout ce qui a été construit ensemble doive disparaître.</p>
        <p>Perdre la parole, la mobilité ou la possibilité d’écrire ne retire pas la capacité de comprendre, d’aimer et de décider. Le silence n’est pas un accord.</p>
      </section>
      <section>
        <h2>La confiance par la protection réciproque</h2>
        <p>LE MONDE AIME souhaite créer un environnement dans lequel chaque membre connaît ses droits, comprend ses engagements et conserve sa liberté de décision.</p>
        <p>Un environnement où les contributions sont reconnues, les responsabilités explicites, les engagements compréhensibles et les conséquences anticipées.</p>
        <p>Où la technologie permet de prévenir les injustices, de révéler les déséquilibres et de proposer des solutions avant que les difficultés ne deviennent des ruptures.</p>
      </section>
      <section>
        <h2>Une intelligence au service du lien</h2>
        <p>Une architecture pour organiser. Une intelligence pour anticiper. Une mémoire pour transmettre. Un ensemble pour construire.</p>
        <p>Le mariage est la première application. L’architecture pourra plus tard accueillir des familles, des associations, des indépendants, des entreprises. Elle ne le fait pas encore.</p>
      </section>
      <section className="manifesto-end">
        <p>La protection rend possible la confiance.</p>
        <p>La confiance rend possible la liberté.</p>
        <p>La liberté rend possible l’engagement.</p>
        <p>L’engagement rend possible l’avenir.</p>
        <h2>LE MONDE AIME®</h2>
        <p>Libres de nous unir. Protégés pour construire.</p>
        <p className="feature-detail">Association LE MONDE AIME. Fondateur et président : Matthieu Lecointre. lemondeaime.com. Ce manifeste n’est pas un contrat.</p>
      </section>
    </article>
  );
}
