import { useMemo, useState } from "react";
import { AgentIcon, ICON_SIZES, type IconSize } from "./AgentIcon";
import { BondStory } from "./BondStory";
import { OPS, type AgentStatus } from "@/lib/wedding/ops";
import { COGNITION } from "@/lib/wedding/trust";

const INK = "#111111";
const COLORS = [
  { name: "Architecture", hex: "#61E9C8", role: "AI, structure" },
  { name: "Intelligente", hex: "#50BFFF", role: "Lecture, liens" },
  { name: "Mémoire", hex: "#B5A2FF", role: "Ce qui est gardé" },
  { name: "Ensemble", hex: "#F68BC9", role: "Le commun" },
];

const STATUSES: AgentStatus[] = ["disponible", "en_veille", "en_analyse", "mission_en_cours", "proposition_disponible", "validation_attendue", "information_manquante", "mission_terminee", "bloque", "non_implemente"];

const CHAPTERS = [
  ["01", "Identité", "identite"],
  ["02", "Fondations", "fondations"],
  ["03", "Typographie", "typo"],
  ["04", "Couleurs", "couleurs"],
  ["05", "Grille", "grille"],
  ["06", "Pictogrammes", "pictos"],
  ["07", "Composants", "composants"],
  ["08", "Capsule", "capsule"],
  ["09", "Rosace", "cadran"],
  ["10", "Agents", "agents"],
  ["11", "États", "etats"],
  ["12", "Connexions", "liens"],
  ["13", "Accessibilité", "a11y"],
  ["14", "Laboratoire", "labo"],
] as const;

const DOMAINS = [
  { id: "calendrier", label: "Calendrier", icon: "planning", agents: ["ceremonie", "planner", "imprevus"] },
  { id: "invites", label: "Invités", icon: "invites", agents: ["placement", "reception", "communication"] },
  { id: "tables", label: "Tables", icon: "placement", agents: ["reception"] },
  { id: "budget", label: "Budget", icon: "budget", agents: ["tresorerie", "echeanciers", "cagnotte"] },
  { id: "prestataires", label: "Prestataires", icon: "prestataires", agents: ["traiteur", "photo", "decoration"] },
  { id: "logistique", label: "Logistique", icon: "logistique", agents: ["transport", "hebergement"] },
  { id: "musique", label: "Musique", icon: "musique", agents: ["art", "ceremonie"] },
  { id: "messages", label: "Messages", icon: "communication", agents: ["secretariat"] },
  { id: "souvenirs", label: "Mémoire", icon: "memoire", agents: ["souvenirs", "art"] },
  { id: "securite", label: "Vigilance", icon: "vigilance", agents: ["accessibilite", "imprevus"] },
  { id: "contrats", label: "Contrats", icon: "contrats", agents: ["engagements", "notariat"] },
  { id: "cagnotte", label: "Cagnotte", icon: "cagnotte", agents: ["fiscalite"] },
];

export function DesignSystemView() {
  const [size, setSize] = useState<IconSize>(48);
  const [stroke, setStroke] = useState(1.15);
  const [gap, setGap] = useState(18);
  const [reading, setReading] = useState<"metiers" | "cognition">("metiers");
  const [status, setStatus] = useState<AgentStatus>("disponible");
  const [layout, setLayout] = useState<"grille" | "liste" | "cadran">("grille");
  const [links, setLinks] = useState(true);
  const [motion, setMotion] = useState(false);
  const [contrast, setContrast] = useState(false);
  const [selected, setSelected] = useState("budget");
  const [domain, setDomain] = useState(DOMAINS[0].id);
  const agent = OPS.find((item) => item.id === selected) ?? OPS[0];
  const activeDomain = DOMAINS.find((item) => item.id === domain) ?? DOMAINS[0];
  const reduced = useMemo(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);

  return (
    <div className="ds" style={{ color: contrast ? "#000" : INK, background: "#fff" }}>
      <header className="ds-hero">
        <p className="section-kicker">AIME®</p>
        <h1>Agentic Design System</h1>
        <p>Plans, instruments, traits fins. Le blanc reste le fond. Les quatre couleurs ne servent qu’à nommer.</p>
      </header>
      <nav className="ds-toc" aria-label="Chapitres">
        {CHAPTERS.map(([n, label, id]) => (
          <a key={id} href={`#${id}`}>{n} {label}</a>
        ))}
      </nav>

      <section id="identite" className="ds-section">
        <h2>01 Identité</h2>
        <p>AIME® — Architecture Intelligente de la Mémoire Ensemble. Le signe est une rosace tracée, pas un sceau plein.</p>
        <Rosace size={120} />
      </section>

      <section id="fondations" className="ds-section">
        <h2>02 Fondations</h2>
        <p>Fond blanc. Encre noire. Contour de 1,15 sur la grille 64. Aucun bouton dégradé, aucun cadran rempli, aucun emoji.</p>
        <div className="ds-row">
          <span className="ds-swatch" style={{ background: "#fff", border: "1px solid #111" }}>Blanc</span>
          <span className="ds-swatch" style={{ background: "#111", color: "#fff" }}>Encre</span>
          <span className="ds-swatch" style={{ background: "#f7f7f5" }}>Papier</span>
        </div>
      </section>

      <section id="typo" className="ds-section">
        <h2>03 Typographie</h2>
        <p className="ds-sans">Outfit pour l’interface. Cette page et les pictogrammes de l’équipe l’utilisent.</p>
        <p className="ds-serif">Georgia pour les titres éditoriaux du mariage. Le reste de l’application conserve encore sa typographie actuelle.</p>
      </section>

      <section id="couleurs" className="ds-section">
        <h2>04 Couleurs</h2>
        <div className="ds-row">
          {COLORS.map((color) => (
            <span key={color.hex} className="ds-swatch" style={{ borderTop: `4px solid ${color.hex}` }}>
              {color.name}
              <small>{color.hex}</small>
              <small>{color.role}</small>
            </span>
          ))}
        </div>
      </section>

      <section id="grille" className="ds-section">
        <h2>05 Grille et proportions</h2>
        <p>Les pictogrammes vivent dans un cercle. Tailles prévues : 16, 24, 32, 48, 64 et 96.</p>
        <div className="ds-row" style={{ alignItems: "end" }}>
          {ICON_SIZES.map((value) => (
            <AgentIcon key={value} id="coordination" title="Orchestration" size={value} status="disponible" />
          ))}
        </div>
      </section>

      <section id="pictos" className="ds-section">
        <h2>06 Pictogrammes</h2>
        <p>Un dessin par spécialité, même trait, mêmes terminaisons. {OPS.length} agents au registre.</p>
        <div className="fleet-grid" style={{ gap }}>
          {OPS.map((item) => (
            <button key={item.id} type="button" className={item.id === selected ? "fleet-mark on" : "fleet-mark"} onClick={() => setSelected(item.id)}>
              <AgentIcon id={item.id} title={item.title} size={size} status={status} stroke={stroke} />
              <span>{item.title}</span>
            </button>
          ))}
        </div>
      </section>

      <section id="composants" className="ds-section">
        <h2>07 Composants</h2>
        <p>AgentIcon est le composant unique. Le motif est la spécialité. La couronne est l’état, lisible sans la couleur.</p>
        {agent && (
          <article className="decision-card">
            <AgentIcon id={agent.id} title={agent.title} size={96} status={status} stroke={stroke} />
            <h2>{agent.title}</h2>
            <p>{agent.objective}</p>
            <p className="feature-detail">{agent.rules}</p>
          </article>
        )}
      </section>

      <section id="capsule" className="ds-section">
        <h2>08 Capsule AI + ME</h2>
        <div className="ds-capsule" aria-hidden="true">
          <span>AI</span>
          <Rosace size={42} />
          <span>ME</span>
        </div>
        <p>Le centre reste l’orchestration. Il ne se remplit pas.</p>
      </section>

      <section id="cadran" className="ds-section">
        <h2>09 Rosace et cadran</h2>
        <p>Les douze métiers reprennent la référence, à l’encre noire sur fond blanc. La lecture Cognition ne relie que les capacités déjà dans le moteur. Rechercher et Créer restent grisés : l’un n’interroge aucune source externe, l’autre n’écrit pas seul.</p>
        <div className="chain">
          <button type="button" className={reading === "metiers" ? "on" : ""} onClick={() => setReading("metiers")}>Métiers</button>
          <button type="button" className={reading === "cognition" ? "on" : ""} onClick={() => setReading("cognition")}>Cognition</button>
        </div>
        <div className="pact-dial">
          {(reading === "metiers"
            ? [
                ["planning", "Organisation"],
                ["budget", "Finances"],
                ["invites", "Invités"],
                ["reception", "Réception"],
                ["traiteur", "Gastronomie"],
                ["musique", "Musique"],
                ["photo", "Image"],
                ["decoration", "Décoration"],
                ["beaute", "Mode"],
                ["artisanat", "Artisanat"],
                ["art", "Création digitale"],
                ["memoire", "Mémoire"],
              ]
            : COGNITION.map(([id, label]) => [id, label])
          ).map((item, index) => {
            const angle = (index / 12) * Math.PI * 2 - Math.PI / 2;
            const left = `${Math.round((50 + Math.cos(angle) * 38) * 10) / 10}%`;
            const top = `${Math.round((50 + Math.sin(angle) * 38) * 10) / 10}%`;
            const live = reading === "metiers" || COGNITION[index][2];
            return (
              <span key={item[0]} className="ds-node" style={{ left, top, opacity: live ? 1 : 0.45 }}>
                <AgentIcon id={reading === "metiers" ? item[0] : "direction"} title={String(item[1])} size={56} status={live ? "disponible" : "non_implemente"} />
              </span>
            );
          })}
        </div>
        <p>Douze domaines, un tous les 30 degrés. Cent quarante-quatre graduations. Les spécialités secondaires n’apparaissent qu’autour du domaine choisi.</p>
        <PrecisionDial domain={activeDomain} onDomain={(id) => setDomain(id)} motion={motion && !reduced} links={links} />
      </section>

      <section id="agents" className="ds-section">
        <h2>10 Agents et spécialités</h2>
        <p>Le registre est celui du moteur. Un futur agent s’ajoute au même tableau, avec son pictogramme.</p>
        {layout === "liste" ? (
          <ul className="ds-list">
            {OPS.map((item) => (
              <li key={item.id}>
                <AgentIcon id={item.id} title={item.title} size={24} status="disponible" />
                <span>{item.title}</span>
                <small>{item.capability}</small>
              </li>
            ))}
          </ul>
        ) : (
          <p className="quiet-note">La grille est au chapitre 06. Le cadran est au chapitre 09.</p>
        )}
        <div className="chain">
          {(["grille", "liste", "cadran"] as const).map((item) => (
            <button key={item} type="button" className={layout === item ? "on" : ""} onClick={() => setLayout(item)}>{item}</button>
          ))}
        </div>
      </section>

      <section id="etats" className="ds-section">
        <h2>11 États</h2>
        <p>Chaque état a une forme. Rien ne tourne pour simuler un travail qui n’a pas lieu.</p>
        <div className="fleet-grid">
          {STATUSES.map((item) => (
            <button key={item} type="button" className={status === item ? "fleet-mark on" : "fleet-mark"} onClick={() => setStatus(item)}>
              <AgentIcon id="budget" title="Budget" size={48} status={item} />
              <span>{item.replaceAll("_", " ")}</span>
            </button>
          ))}
        </div>
      </section>

      <section id="liens" className="ds-section">
        <h2>12 Connexions</h2>
        {agent && <p>{agent.title} dépend de {agent.dependsOn.length ? agent.dependsOn.join(", ") : "personne"}.</p>}
      </section>

      <section id="a11y" className="ds-section">
        <h2>13 Accessibilité</h2>
        <p>Chaque icône a un nom et un état. Le contraste de cette page peut passer au noir pur. Le mouvement réduit du système désactive l’essai du laboratoire.</p>
        <button type="button" className="header-cta" onClick={() => setContrast((value) => !value)}>{contrast ? "Contraste courant" : "Contraste renforcé"}</button>
      </section>

      <section id="labo" className="ds-section">
        <h2>14 Laboratoire</h2>
        <label className="money-input">Taille
          <select value={size} onChange={(event) => setSize(Number(event.target.value) as IconSize)} aria-label="Taille des pictogrammes">
            {ICON_SIZES.map((value) => <option key={value} value={value}>{value} px</option>)}
          </select>
        </label>
        <label className="money-input">Trait
          <input type="range" min={0.8} max={2} step={0.05} value={stroke} onChange={(event) => setStroke(Number(event.target.value))} aria-label="Épaisseur des contours" />
        </label>
        <label className="money-input">Espacement
          <input type="range" min={8} max={40} step={1} value={gap} onChange={(event) => setGap(Number(event.target.value))} aria-label="Espacement" />
        </label>
        <label className="checkline"><input type="checkbox" checked={links} onChange={(event) => setLinks(event.target.checked)} /> Connexions du cadran</label>
        <label className="checkline"><input type="checkbox" checked={motion} onChange={(event) => setMotion(event.target.checked)} /> Essai de mouvement, laboratoire seulement</label>
        <p className="quiet-note">{reduced ? "Mouvement réduit actif : l’essai reste immobile." : "Le mouvement du laboratoire ne représente pas l’activité d’un agent."}</p>
      </section>
      <section id="inclusion" className="ds-section">
        <h2>Inclusion</h2>
        <p>Le bouton Adapter est présent sur chaque écran. Il change la présentation, pas le dossier. Les phrases de communication sont des boutons égaux. Le cadran a déjà une liste en dessous.</p>
        <p>Un regard simulé, un souffle simulé et le silence ne produisent ni choix ni signature. La commande oculaire réelle n’est pas branchée.</p>
      </section>
      <section id="protection" className="ds-section">
        <h2>Cercle de protection</h2>
        <p>Deux capsules, un espace commun, une sortie. Les identités restent.</p>
        <BondStory />
      </section>
    </div>
  );
}

function Rosace({ size }: { size: number }) {
  const colors = ["#61E9C8", "#50BFFF", "#B5A2FF", "#F68BC9"];
  const round = (value: number) => Math.round(value * 10) / 10;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="none" stroke="#111" strokeWidth="0.8" />
      {Array.from({ length: 12 }, (_, index) => {
        const angle = (index / 12) * Math.PI * 2;
        return <circle key={index} cx={round(32 + Math.cos(angle) * 9)} cy={round(32 + Math.sin(angle) * 9)} r="11" fill="none" stroke={colors[index % 4]} strokeWidth="0.8" />;
      })}
      <circle cx="32" cy="32" r="2" fill="none" stroke="#111" strokeWidth="0.8" />
    </svg>
  );
}

function PrecisionDial({
  domain,
  onDomain,
  motion,
  links,
}: {
  domain: (typeof DOMAINS)[number];
  onDomain: (id: string) => void;
  motion: boolean;
  links: boolean;
}) {
  const round = (value: number) => Math.round(value * 10) / 10;
  const ticks = Array.from({ length: 144 }, (_, index) => {
    const angle = (index / 144) * Math.PI * 2 - Math.PI / 2;
    const major = index % 12 === 0;
    const inner = major ? 118 : 124;
    return { x1: round(160 + Math.cos(angle) * inner), y1: round(160 + Math.sin(angle) * inner), x2: round(160 + Math.cos(angle) * 132), y2: round(160 + Math.sin(angle) * 132), major };
  });
  return (
    <div className="ds-dial">
      <svg viewBox="0 0 320 320" role="img" aria-label="Cadran blanc de précision">
        <rect width="320" height="320" fill="#fff" />
        {ticks.map((tick, index) => (
          <line key={index} x1={tick.x1} y1={tick.y1} x2={tick.x2} y2={tick.y2} stroke="#111" strokeWidth={tick.major ? 1 : 0.4} />
        ))}
        <circle cx="160" cy="160" r="18" fill="none" stroke="#111" strokeWidth="1" />
        {links &&
          DOMAINS.filter((item) => item.id === domain.id).flatMap((item) => {
            const index = DOMAINS.indexOf(item);
            const angle = (index / 12) * Math.PI * 2 - Math.PI / 2;
            return item.agents.map((agentId, agentIndex) => {
              const spread = (agentIndex - (item.agents.length - 1) / 2) * 0.35;
              return <line key={agentId} x1={round(160 + Math.cos(angle) * 92)} y1={round(160 + Math.sin(angle) * 92)} x2={round(160 + Math.cos(angle + spread) * 58)} y2={round(160 + Math.sin(angle + spread) * 58)} stroke="#111" strokeWidth="0.6" className={motion ? "ds-draw" : undefined} />;
            });
          })}
      </svg>
      {DOMAINS.map((item, index) => {
        const angle = (index / 12) * Math.PI * 2 - Math.PI / 2;
        const left = `${round(50 + Math.cos(angle) * 29)}%`;
        const top = `${round(50 + Math.sin(angle) * 29)}%`;
        return (
          <button key={item.id} type="button" className="ds-node" style={{ left, top }} aria-label={item.label} aria-pressed={domain.id === item.id} onClick={() => onDomain(item.id)}>
            <AgentIcon id={item.icon} title={item.label} size={32} status={domain.id === item.id ? "mobilise" : "disponible"} />
          </button>
        );
      })}
      <div className="ds-satellites">
        {domain.agents.map((id) => {
          const found = OPS.find((item) => item.id === id);
          return found ? (
            <span key={id}>
              <AgentIcon id={id} title={found.title} size={32} status="en_veille" />
              {found.title}
            </span>
          ) : null;
        })}
      </div>
    </div>
  );
}
