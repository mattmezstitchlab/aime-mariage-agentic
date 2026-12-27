import { useEffect, useState } from "react";
import { A11Y_SOURCES, DEVICES, ORIENTATIONS, PHRASES, SITUATIONS, STORY_KINDS, choiceFrom, foyer, hardship, storyEntry, type Phrase } from "@/lib/wedding/inclusion";

const PEOPLE = {
  lea: { name: "Léa", note: "Interface habituelle. Réglage privé, non montré à Noam." },
  noam: { name: "Noam", note: "Textes agrandis et phrases courtes. Réglage privé, non montré à Léa." },
} as const;

export function InclusionView() {
  const [who, setWho] = useState<keyof typeof PEOPLE>("lea");
  const [phrase, setPhrase] = useState<Phrase | null>(null);
  const [reason, setReason] = useState("Aucun choix. Le silence n’en est pas un.");
  const [scan, setScan] = useState(false);
  const [index, setIndex] = useState(0);
  const [dwell, setDwell] = useState(1500);
  const [story, setStory] = useState("");
  const [kind, setKind] = useState<(typeof STORY_KINDS)[number][0]>("souvenir");
  const [entries, setEntries] = useState<ReturnType<typeof storyEntry>[]>([]);
  const [wish, setWish] = useState("");
  const [situation, setSituation] = useState<(typeof SITUATIONS)[number]>("union_libre");
  const caseFile = foyer(situation);
  const help = hardship();
  const other = who === "lea" ? "noam" : "lea";

  useEffect(() => {
    if (!scan) return;
    const id = window.setInterval(() => setIndex((value) => (value + 1) % PHRASES.length), Math.max(dwell, 800));
    return () => window.clearInterval(id);
  }, [scan, dwell]);

  function pick(value: Phrase | null, extra?: { silence?: boolean; gaze?: boolean; breath?: boolean }) {
    const result = choiceFrom({ phrase: value, ...extra });
    setPhrase(result.phrase);
    setReason(result.reason);
  }

  function speak(value: string) {
    window.speechSynthesis?.cancel();
    window.speechSynthesis?.speak(new SpeechSynthesisUtterance(value));
  }

  return (
    <article className="manifesto inclusion">
      <p className="section-kicker">LE MONDE AIME®</p>
      <h1>Chacun doit pouvoir exprimer sa volonté.</h1>
      <p className="manifesto-lead">Parce que la dignité humaine ne dépend pas de la possibilité de parler, d’écrire ou de signer.</p>
      <p>WCAG 2.2 niveau AA est visé. Le RGAA 4 est le référentiel examiné. Aucune conformité n’est déclarée : aucun audit n’a été fait.</p>

      <section>
        <h2>Deux capsules, un projet</h2>
        <p>Projet commun fictif : rénover un gîte. {PEOPLE[who].name} voit sa présentation. {PEOPLE[other].name} ne voit pas ce réglage.</p>
        <div className="chain">
          <button type="button" className={who === "lea" ? "on" : ""} onClick={() => setWho("lea")}>Capsule de Léa</button>
          <button type="button" className={who === "noam" ? "on" : ""} onClick={() => setWho("noam")}>Capsule de Noam</button>
        </div>
        <div className={who === "noam" ? "capsule-demo large" : "capsule-demo"}>
          <p>{PEOPLE[who].note}</p>
          <p>Espace commun : le gîte, les questions, les manques. Rien de médical.</p>
        </div>
      </section>

      <section aria-label="Communication alternative">
        <h2>Dire autrement</h2>
        <p>Simulation. Un regard, un souffle ou l’absence de réaction ne choisit rien, et ne signe rien.</p>
        <div className="phrase-grid">
          {PHRASES.map((item, itemIndex) => (
            <button key={item} type="button" className={scan && index === itemIndex ? "phrase on" : phrase === item ? "phrase on" : "phrase"} aria-pressed={phrase === item} onClick={() => pick(item)} onPointerDown={() => {
              const timer = window.setTimeout(() => pick(item), dwell);
              const up = () => { window.clearTimeout(timer); window.removeEventListener("pointerup", up); };
              window.addEventListener("pointerup", up);
            }}>
              {item}
            </button>
          ))}
        </div>
        <div className="chain">
          <button type="button" onClick={() => setScan((value) => !value)}>{scan ? "Arrêter le balayage" : "Balayage simulé"}</button>
          <button type="button" onClick={() => pick(PHRASES[index])}>Contacteur unique</button>
          <button type="button" onClick={() => pick(null, { gaze: true })}>Simuler un regard</button>
          <button type="button" onClick={() => pick(null, { breath: true })}>Simuler un souffle</button>
          <button type="button" onClick={() => pick(null, { silence: true })}>Ne rien faire</button>
          <button type="button" onClick={() => phrase && speak(phrase)}>Lire à voix haute</button>
          <button type="button" onClick={() => window.speechSynthesis?.cancel()}>Arrêter la voix</button>
        </div>
        <label>Temps de maintien
          <select aria-label="Temps de maintien" value={dwell} onChange={(event) => setDwell(Number(event.target.value))}>
            <option value={800}>Court</option>
            <option value={1500}>Moyen</option>
            <option value={3000}>Long</option>
          </select>
        </label>
        <p>{reason}</p>
        <p className="feature-detail">La commande oculaire et la commande par souffle ne sont pas branchées. Les boutons ci-dessus montrent seulement qu’elles ne produiraient pas un accord.</p>
      </section>

      <section>
        <h2>Notre histoire</h2>
        <p>Facultatif. Aucun score d’amour, de sincérité ou de légitimité.</p>
        <label>Texte
          <input aria-label="Souvenir" value={story} onChange={(event) => setStory(event.target.value)} />
        </label>
        <select aria-label="Nature du souvenir" value={kind} onChange={(event) => setKind(event.target.value as typeof kind)}>
          {STORY_KINDS.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
        <button type="button" className="inline-action" onClick={() => { if (!story.trim()) return; setEntries((list) => [...list, storyEntry(kind, story, who)]); setStory(""); }}>Garder sur cet écran</button>
        <ul>
          {entries.filter((entry) => entry.shared || entry.author === who).map((entry) => (
            <li key={entry.id}>{STORY_KINDS.find((item) => item[0] === entry.kind)?.[1]} · {entry.text}{entry.score === null ? "" : " score interdit"}</li>
          ))}
        </ul>
        <p className="quiet-note">Un souvenir personnel de {PEOPLE[other].name} n’est pas affiché ici.</p>
      </section>

      <section>
        <h2>Et si demain je ne pouvais plus m’exprimer ?</h2>
        <label>Intention personnelle, pas un acte
          <textarea aria-label="Souhait personnel" value={wish} onChange={(event) => setWish(event.target.value)} rows={3} />
        </label>
        <p>{wish.trim() ? "Noté comme intention. Rien n’est transmis, même en cas de décès." : "Rien n’est encore écrit."}</p>
        {DEVICES.map((device) => (
          <article key={device.id}>
            <h3>{device.title}</h3>
            <p>{device.covers} {device.not}</p>
            <p className="feature-detail">{device.source}</p>
            {device.url && <a href={device.url}>Lire la source</a>}
          </article>
        ))}
      </section>

      <section>
        <h2>Et si demain je n’étais plus là ?</h2>
        <p>{caseFile.fiction}</p>
        <div className="chain">
          {SITUATIONS.map((item) => (
            <button key={item} type="button" className={situation === item ? "on" : ""} onClick={() => setSituation(item)}>{item.replaceAll("_", " ")}</button>
          ))}
        </div>
        <p>{caseFile.note} {caseFile.notCalculated}</p>
        <p>Manques : {caseFile.missing.join(", ")}.</p>
        <ul>{caseFile.questions.map((question) => <li key={question}>{question}</li>)}</ul>
      </section>

      <section>
        <h2>Si le logement ou le revenu manque</h2>
        <p>{help.limit}</p>
        <ul>
          {ORIENTATIONS.map(([name, role, url]) => (
            <li key={name}><a href={url}>{name}</a> — {role}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Coconception</h2>
        <p>LE MONDE AIME souhaite travailler avec les personnes concernées, des associations, des aidants et des professionnels. Aucun partenariat n’est acquis.</p>
        {A11Y_SOURCES.map((source) => (
          <p key={source.id}><a href={source.url}>{source.title}</a> — {source.detail}</p>
        ))}
      </section>
    </article>
  );
}
