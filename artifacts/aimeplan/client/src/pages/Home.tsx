import { useEffect, useMemo, useState } from "react";
import { CalendarDays, Check, ChevronLeft, ChevronRight, CircleHelp, Clock3, FileText, Heart, ListChecks, MapPin, Plus, Users, Wallet, X } from "lucide-react";
import { useLocation } from "wouter";

type Task = { id: number; title: string; category: string; due: string; owner: string; done: boolean };
type Expense = { id: number; name: string; planned: number; committed: number; note: string };
type Decision = { id: number; title: string; category: string; date: string; status: "Validée" | "À trancher"; context: string; options: string };
type Memory = { couple: string; date: string; place: string; guests: number; budget: number; note: string };
type Data = { tasks: Task[]; expenses: Expense[]; decisions: Decision[]; memory: Memory };

const initial: Data = {
  tasks: [
    { id: 1, title: "Valider le menu avec le traiteur", category: "Réception", due: "12 juin 2027", owner: "Camille", done: false },
    { id: 2, title: "Choisir les tenues des témoins", category: "Cérémonie", due: "18 juin 2027", owner: "Gabriel", done: false },
    { id: 3, title: "Envoyer les faire-part", category: "Invités", due: "24 juin 2027", owner: "Camille & Gabriel", done: false },
    { id: 4, title: "Confirmer la playlist du dîner", category: "Ambiance", due: "2 juin 2027", owner: "Gabriel", done: true },
  ],
  expenses: [
    { id: 1, name: "Lieu de réception", planned: 6800, committed: 6800, note: "Devis signé · 120 personnes" },
    { id: 2, name: "Traiteur & boissons", planned: 9200, committed: 4600, note: "Acompte versé · menu à confirmer" },
    { id: 3, name: "Photo & vidéo", planned: 2400, committed: 1200, note: "Acompte de réservation" },
    { id: 4, name: "Fleurs & décoration", planned: 1800, committed: 0, note: "Estimation · devis à demander" },
    { id: 5, name: "Musique", planned: 1350, committed: 900, note: "DJ confirmé · options à préciser" },
    { id: 6, name: "Tenues & beauté", planned: 2200, committed: 700, note: "Budget estimatif" },
  ],
  decisions: [
    { id: 1, title: "Cérémonie laïque dans le jardin", category: "Lieu", date: "26 mai 2027", status: "Validée", context: "Le jardin peut accueillir les 120 invités. Le plan B intérieur reste disponible en cas de pluie.", options: "Jardin · Salle intérieure · Mairie uniquement" },
    { id: 2, title: "Menu végétarien pour tous les invités", category: "Traiteur", date: "À décider avant le 12 juin 2027", status: "À trancher", context: "Le traiteur propose un menu commun ou deux menus au choix. Le choix change le devis et le service.", options: "Menu unique végétarien · Choix viande/végétarien" },
    { id: 3, title: "Palette sauge & crème", category: "Ambiance", date: "18 mai 2027", status: "Validée", context: "Palette reprise sur la papeterie et les éléments de table.", options: "Sauge & crème · Terracotta · Bleu nuit" },
  ],
  memory: { couple: "Camille & Gabriel", date: "Samedi 19 septembre 2027", place: "Domaine des Tilleuls · Provence", guests: 120, budget: 26000, note: "Un mariage à notre image, chaleureux et simple. Cérémonie laïque en extérieur si la météo le permet. Prévoir une solution de repli pour les personnes à mobilité réduite." },
};

const money = (n: number) => new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
type View = "Accueil" | "Budget" | "Plan" | "Décisions" | "Mémoire";
const nav: View[] = ["Accueil", "Budget", "Plan", "Décisions", "Mémoire"];
const photos = [
  { src: "/images/provence-gallery-main.jpg", alt: "Domaine provençal entouré de jardins" },
  { src: "/images/provence-ceremony.jpg", alt: "Cérémonie et réception dans un domaine" },
  { src: "/images/provence-garden.jpg", alt: "Allée de jardin dans un domaine de Provence" },
  { src: "/images/provence-reception.png", alt: "Réception de mariage sous les arbres" },
];

export default function Home() {
  const [location, navigate] = useLocation();
  const viewPaths: Record<View, string> = { "Accueil": "/", "Budget": "/budget", "Plan": "/plan", "Décisions": "/decisions", "Mémoire": "/memoire" };
  const pathViews: Record<string, View> = { "/": "Accueil", "/budget": "Budget", "/plan": "Plan", "/decisions": "Décisions", "/memoire": "Mémoire" };
  const view = pathViews[location] ?? "Accueil";
  const setView = (next: View) => navigate(viewPaths[next]);
  const [data, setData] = useState<Data>(() => {
    try { const stored = localStorage.getItem("aime-wedding-v1"); return stored ? JSON.parse(stored) as Data : initial; } catch { return initial; }
  });
  const [toast, setToast] = useState("");
  const [showDecision, setShowDecision] = useState(false);
  const [decisionDraft, setDecisionDraft] = useState("");
  const [activePhoto, setActivePhoto] = useState<number | null>(null);
  useEffect(() => { localStorage.setItem("aime-wedding-v1", JSON.stringify(data)); }, [data]);
  useEffect(() => { if (!toast) return; const t = window.setTimeout(() => setToast(""), 2600); return () => window.clearTimeout(t); }, [toast]);
  useEffect(() => {
    if (activePhoto === null) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setActivePhoto(null); if (event.key === "ArrowRight") setActivePhoto(i => i === null ? null : (i + 1) % photos.length); if (event.key === "ArrowLeft") setActivePhoto(i => i === null ? null : (i + photos.length - 1) % photos.length); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activePhoto]);
  const totals = useMemo(() => data.expenses.reduce((a, e) => ({ planned: a.planned + e.planned, committed: a.committed + e.committed }), { planned: 0, committed: 0 }), [data.expenses]);
  const done = data.tasks.filter(t => t.done).length;
  const progress = data.tasks.length ? Math.round(done / data.tasks.length * 100) : 0;
  const daysUntil = Math.max(0, Math.ceil((new Date("2027-09-19T12:00:00").getTime() - Date.now()) / 86400000));
  const update = (message: string, next: Data) => { setData(next); setToast(message); };
  const toggleTask = (id: number) => update("Avancement enregistré", { ...data, tasks: data.tasks.map(t => t.id === id ? { ...t, done: !t.done } : t) });
  const updateExpense = (id: number, key: "planned" | "committed", value: string) => setData(d => ({ ...d, expenses: d.expenses.map(e => e.id === id ? { ...e, [key]: Math.max(0, Number(value) || 0) } : e) }));
  const addDecision = () => { if (!decisionDraft.trim()) return; update("Décision ajoutée à votre mémoire", { ...data, decisions: [{ id: Date.now(), title: decisionDraft.trim(), category: "À classer", date: "À décider", status: "À trancher", context: "Ajoutez le contexte, les options envisagées et la personne qui validera.", options: "À compléter" }, ...data.decisions] }); setDecisionDraft(""); setShowDecision(false); };
  const addTask = () => update("Tâche ajoutée au plan", { ...data, tasks: [...data.tasks, { id: Date.now(), title: "Nouvelle tâche à définir", category: "Organisation", due: "À planifier", owner: "Camille & Gabriel", done: false }] });
  const reset = () => update("Exemple restauré", initial);
  const heroLabel: Record<View, string> = { "Accueil": "Le projet en un regard", "Budget": "Les chiffres du projet", "Plan": "Le plan d’organisation", "Décisions": "Le journal des décisions", "Mémoire": "La mémoire du mariage" };

  return <div className="aime-page">
    <header className="site-header">
      <a className="wordmark" href="/" onClick={e => { e.preventDefault(); setView("Accueil"); }} aria-label="AIME, accueil"><span className="wordmark-script">a.</span><span className="wordmark-name">AIME<small>ATELIER & ÉTUDE</small></span></a>
      <nav className="site-nav" aria-label="Navigation du projet">{nav.map(item => <button key={item} className={view === item ? "site-nav-link selected" : "site-nav-link"} onClick={() => setView(item)}>{item === "Accueil" ? "Projet" : item === "Plan" ? "Organisation" : item}</button>)}<a className="site-nav-link" href="/agents">Équipe AIME</a></nav>
      <div className="header-actions"><button className="header-reset" onClick={reset}>Réinitialiser l’exemple</button><button className="header-cta" onClick={() => view === "Plan" ? addTask() : setShowDecision(true)}>{view === "Plan" ? <><Plus size={16}/> Ajouter une tâche</> : <><Plus size={16}/> Ajouter une décision</>}</button></div>
    </header>

    <main className="main-content">
      <div className="eyebrow-row"><span>{heroLabel[view]}</span><span className="eyebrow-rule"/><span className="save-indicator"><i/> Enregistré sur cet appareil</span></div>
      {view === "Accueil" ? <>
        <section className="detail-hero">
          <div className="photo-gallery" aria-label="Galerie du domaine de réception">
            <button className="gallery-photo gallery-main" onClick={() => setActivePhoto(0)}><img src={photos[0].src} alt={photos[0].alt}/><span className="photo-caption">Le lieu · Provence</span></button>
            {photos.slice(1).map((photo, index) => <button key={photo.src} className={`gallery-photo gallery-small gallery-small-${index + 1}`} onClick={() => setActivePhoto(index + 1)}><img src={photo.src} alt={photo.alt}/></button>)}
            <button className="gallery-count" onClick={() => setActivePhoto(0)}><span className="gallery-dots">▦</span> Voir les 4 photos</button>
          </div>
          <div className="wedding-details">
            <div className="tags"><span>Mariage</span><span>Provence</span><span>{data.memory.guests} invités</span></div>
            <div className="detail-title-row"><h1>{data.memory.couple}</h1><div className="hero-budget"><small>ENVELOPPE PRÉVUE</small><strong>{money(data.memory.budget)}</strong></div></div>
            <div className="facts-row"><span><MapPin size={17}/>{data.memory.place}</span><span><CalendarDays size={17}/>{data.memory.date.replace(/^Samedi /, "")}</span><span><Users size={17}/>{data.memory.guests} invités</span></div>
            <div className="description-block"><h2>À propos de votre journée</h2><p>{data.memory.note}</p><p>Un seul espace pour garder le fil : les choix déjà faits, les questions ouvertes, les personnes à recontacter et les prochaines étapes. Les montants et notes ci-dessous sont modifiables.</p></div>
            <div className="hero-meta"><span><i className="meta-dot"/> {daysUntil} jours avant le jour J</span><span>{progress}% du plan accompli</span></div>
            <div className="hero-progress"><span style={{width: `${progress}%`}}/></div>
          </div>
        </section>
        <section className="features-section"><div className="section-title-row"><h2>Les repères de votre mariage</h2><button className="subtle-link" onClick={() => setView("Mémoire")}>Modifier les informations <ChevronRight size={15}/></button></div><div className="feature-grid">
          <Feature title="Date & lieu" subtitle="LE GRAND JOUR" value={data.memory.date.replace(/^Samedi /, "")} detail={data.memory.place} icon={<CalendarDays size={17}/>} onClick={() => setView("Mémoire")}/>
          <Feature title="Invités" subtitle="LISTE INDICATIVE" value={`${data.memory.guests} personnes`} detail="Nombre à confirmer" icon={<Users size={17}/>} onClick={() => setView("Mémoire")}/>
          <Feature title="Budget" subtitle="PRÉVU · ENGAGÉ" value={money(totals.planned)} detail={`${money(totals.committed)} déjà engagés`} icon={<Wallet size={17}/>} onClick={() => setView("Budget")}/>
          <Feature title="Prochain choix" subtitle="À TRANCHER" value={data.decisions.find(d => d.status === "À trancher")?.title ?? "Tout est décidé"} detail={data.decisions.find(d => d.status === "À trancher")?.date ?? "Aucune décision en attente"} icon={<Check size={17}/>} onClick={() => setView("Décisions")}/>
        </div></section>
        <section className="below-grid"><div className="lower-section"><div className="section-title-row"><div><span className="section-kicker">CETTE SEMAINE</span><h2>Les prochaines étapes</h2></div><button className="subtle-link" onClick={() => setView("Plan")}>Tout le plan <ChevronRight size={15}/></button></div><div className="task-list">{data.tasks.filter(t => !t.done).slice(0,3).map(t => <TaskRow key={t.id} task={t} onToggle={toggleTask}/>)}</div></div><div className="lower-section memory-quote"><span className="section-kicker">LE FIL CONDUCTEUR</span><h2>À garder en tête</h2><p>“{data.memory.note}”</p><button className="subtle-link" onClick={() => setView("Mémoire")}>Ouvrir la mémoire <ChevronRight size={15}/></button></div></section>
        <section className="below-grid second-row"><div className="lower-section"><div className="section-title-row"><div><span className="section-kicker">SUIVI FINANCIER</span><h2>Une vision claire du budget</h2></div><button className="subtle-link" onClick={() => setView("Budget")}>Détails <ChevronRight size={15}/></button></div><div className="budget-summary"><div><small>Prévu</small><b>{money(totals.planned)}</b></div><div><small>Engagé</small><b>{money(totals.committed)}</b></div><div><small>Reste estimé</small><b>{money(data.memory.budget - totals.planned)}</b></div></div><div className="budget-track"><span style={{width: `${Math.min(100, totals.committed / data.memory.budget * 100)}%`}}/><i style={{width: `${Math.min(100, Math.max(0, (totals.planned - totals.committed) / data.memory.budget * 100))}%`}}/></div><p className="quiet-note">Les estimations et engagements sont séparés par poste.</p></div><div className="lower-section"><div className="section-title-row"><div><span className="section-kicker">TRACE DES CHOIX</span><h2>Décisions récentes</h2></div><button className="subtle-link" onClick={() => setView("Décisions")}>Tout voir <ChevronRight size={15}/></button></div>{data.decisions.slice(0,2).map(d => <div className="decision-line" key={d.id}><span className={d.status === "Validée" ? "status-dot done" : "status-dot pending"}/><span>{d.title}<small>{d.category} · {d.date}</small></span></div>)}</div></section>
      </> : <>
        <section className="subpage-heading"><div><h1>{view === "Budget" ? "Budget du mariage" : view === "Plan" ? "Plan d’organisation" : view === "Décisions" ? "Journal des décisions" : "Mémoire du projet"}</h1><p>{data.memory.couple} <span>·</span> {data.memory.date} <span>·</span> {data.memory.place}</p></div>{view === "Plan" && <button className="header-cta" onClick={addTask}><Plus size={16}/> Ajouter une tâche</button>}{view === "Décisions" && <button className="header-cta" onClick={() => setShowDecision(true)}><Plus size={16}/> Ajouter une décision</button>}</section>
        {view === "Plan" && <section className="view-section"><div className="section-title-row"><div><span className="section-kicker">AVANCEMENT</span><h2>{done} sur {data.tasks.length} tâches terminées</h2></div><span className="percent-pill">{progress}%</span></div><div className="task-list full-task-list">{data.tasks.map(t => <TaskRow key={t.id} task={t} onToggle={toggleTask}/>)}</div><p className="quiet-note">Les échéances sont indicatives. Ajustez-les selon vos prestataires et votre rythme.</p></section>}
        {view === "Budget" && <><section className="budget-topline"><div><span className="section-kicker">ENVELOPPE TOTALE</span><h2>{money(data.memory.budget)}</h2><p>Un repère de départ, à ajuster au fil des devis.</p></div><div className="budget-summary"><div><small>Prévu</small><b>{money(totals.planned)}</b></div><div><small>Engagé</small><b>{money(totals.committed)}</b></div><div><small>Disponible</small><b>{money(data.memory.budget - totals.committed)}</b></div></div></section><section className="view-section"><div className="section-title-row"><div><span className="section-kicker">DÉTAIL PAR POSTE</span><h2>Prévu & engagé</h2></div><span className="quiet-note">Estimations de démonstration</span></div><div className="expense-table"><div className="expense-head"><span>POSTE</span><span>PRÉVU</span><span>ENGAGÉ</span><span>ÉCART</span></div>{data.expenses.map(e => <div className="expense-row" key={e.id}><span className="expense-name">{e.name}<small>{e.note}</small></span><label className="money-input"><span>€</span><input aria-label={`Prévu ${e.name}`} type="number" min="0" step="50" value={e.planned} onChange={ev => updateExpense(e.id, "planned", ev.target.value)}/></label><label className="money-input"><span>€</span><input aria-label={`Engagé ${e.name}`} type="number" min="0" step="50" value={e.committed} onChange={ev => updateExpense(e.id, "committed", ev.target.value)}/></label><span className={e.planned - e.committed >= 0 ? "expense-gap" : "expense-gap over"}>{money(e.planned - e.committed)}</span></div>)}<div className="expense-total"><b>Total</b><b>{money(totals.planned)}</b><b>{money(totals.committed)}</b><b>{money(totals.planned - totals.committed)}</b></div></div><p className="quiet-note"><CircleHelp size={14}/> Le total prévu additionne les enveloppes. Le total engagé additionne les acomptes et montants confirmés.</p></section></>}
        {view === "Décisions" && <section className="decision-list">{data.decisions.map(d => <article className="decision-card" key={d.id}><div className="decision-card-top"><span className="category-tag">{d.category}</span><span className={d.status === "Validée" ? "decision-status approved" : "decision-status pending"}><i/>{d.status}</span></div><h2>{d.title}</h2><p>{d.context}</p><div className="option-line"><span>Options envisagées</span><b>{d.options}</b></div><div className="decision-card-bottom"><span><CalendarDays size={14}/>{d.date}</span>{d.status === "À trancher" && <button className="inline-action" onClick={() => update("Choix enregistré comme validé", { ...data, decisions: data.decisions.map(x => x.id === d.id ? { ...x, status: "Validée", date: "Aujourd’hui" } : x) })}><Check size={14}/> Marquer comme validée</button>}</div></article>)}</section>}
        {view === "Mémoire" && <section className="view-section memory-editor"><div className="section-title-row"><div><span className="section-kicker">CONTEXTE & RÉFÉRENCES</span><h2>Ce qui guide vos choix</h2></div><span className="local-tag"><i/> Mémoire locale</span></div><div className="memory-fields"><label>Les organisateurs<input value={data.memory.couple} onChange={e => setData({ ...data, memory: { ...data.memory, couple: e.target.value } })}/></label><label>La date<input value={data.memory.date} onChange={e => setData({ ...data, memory: { ...data.memory, date: e.target.value } })}/></label><label>Le lieu<input value={data.memory.place} onChange={e => setData({ ...data, memory: { ...data.memory, place: e.target.value } })}/></label><label>Nombre d’invités<input type="number" value={data.memory.guests} onChange={e => setData({ ...data, memory: { ...data.memory, guests: Number(e.target.value) } })}/></label><label>Enveloppe globale (€)<input type="number" value={data.memory.budget} onChange={e => setData({ ...data, memory: { ...data.memory, budget: Number(e.target.value) } })}/></label><label className="wide-field">La vision du mariage<textarea rows={4} value={data.memory.note} onChange={e => setData({ ...data, memory: { ...data.memory, note: e.target.value } })}/></label></div><p className="quiet-note"><Check size={14}/> Vos modifications sont enregistrées automatiquement dans ce navigateur.</p></section>}
      </>}
      <footer className="site-footer"><span>AIME <i>·</i> Votre projet, gardé en mémoire.</span><span>Données de démonstration · Enregistrées sur cet appareil</span></footer>
    </main>

    {toast && <div className="toast" role="status"><Check size={16}/>{toast}<button onClick={() => setToast("")} aria-label="Fermer"><X size={14}/></button></div>}
    {showDecision && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setShowDecision(false); }}><div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close" onClick={() => setShowDecision(false)} aria-label="Fermer"><X size={18}/></button><span className="section-kicker">MÉMOIRE DES CHOIX</span><h2 id="modal-title">Quelle décision voulez-vous garder ?</h2><p>Notez le choix à examiner. Vous pourrez ensuite ajouter le contexte et les options.</p><input autoFocus value={decisionDraft} onChange={e => setDecisionDraft(e.target.value)} onKeyDown={e => e.key === "Enter" && addDecision()} placeholder="Ex. Choisir les fleurs de la cérémonie"/><div className="modal-actions"><button className="modal-secondary" onClick={() => setShowDecision(false)}>Annuler</button><button className="header-cta" onClick={addDecision}><Plus size={16}/> Ajouter au journal</button></div></div></div>}
    {activePhoto !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Galerie du lieu" onClick={() => setActivePhoto(null)}><button className="lightbox-close" onClick={() => setActivePhoto(null)} aria-label="Fermer"><X size={23}/></button><button className="lightbox-arrow previous" onClick={e => { e.stopPropagation(); setActivePhoto((activePhoto + photos.length - 1) % photos.length); }} aria-label="Photo précédente"><ChevronLeft size={24}/></button><img src={photos[activePhoto].src} alt={photos[activePhoto].alt} onClick={e => e.stopPropagation()}/><button className="lightbox-arrow next" onClick={e => { e.stopPropagation(); setActivePhoto((activePhoto + 1) % photos.length); }} aria-label="Photo suivante"><ChevronRight size={24}/></button><span className="lightbox-count">{activePhoto + 1} / {photos.length}</span></div>}
  </div>;
}

function Feature({ title, subtitle, value, detail, icon, onClick }: { title: string; subtitle: string; value: string; detail: string; icon: React.ReactNode; onClick: () => void }) {
  return <button className="feature-card" onClick={onClick}><span className="feature-head">{title}<i>{icon}</i></span><small>{subtitle}</small><strong>{value}</strong><span className="feature-detail">{detail}</span></button>;
}

function TaskRow({ task, onToggle }: { task: Task; onToggle: (id: number) => void }) {
  return <div className={task.done ? "task-row is-done" : "task-row"}><button className={task.done ? "task-check checked" : "task-check"} aria-label={task.done ? `Marquer ${task.title} comme à faire` : `Terminer ${task.title}`} onClick={() => onToggle(task.id)}>{task.done && <Check size={13}/>}</button><div className="task-main"><span>{task.title}</span><small>{task.category} · {task.owner}</small></div><span className="task-date"><CalendarDays size={14}/>{task.due}</span></div>;
}
