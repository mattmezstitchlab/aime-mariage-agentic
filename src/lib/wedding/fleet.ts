import type { Mission, MissionState, PayModel, SchedulePart } from "./types.ts";
import { buildSchedule } from "./money.ts";

export type AgentLevel = "automatique" | "delegue" | "humain";

export type AgentSpec = {
  id: string;
  pole: "gouvernance" | "mariage" | "administratif";
  title: string;
  mission: string;
  inputs: string;
  outputs: string;
  scope: string;
  permissions: string;
  triggers: string;
  dependsOn: string[];
  level: AgentLevel;
  limits: string;
};

const line = (partial: AgentSpec): AgentSpec => partial;

export const AGENTS: AgentSpec[] = [
  line({ id: "presidence", pole: "gouvernance", title: "Assistance à la présidence", mission: "Préparer les exceptions pour Matthieu Laurent Lecointre, point zéro.", inputs: "Alertes, délégations, dossiers en arrêt.", outputs: "Liste d’exceptions, jamais une décision signée.", scope: "Tous les dossiers dont l’accès a été ouvert.", permissions: "Lecture. Aucune auto-approbation.", triggers: "Exception, conflit d’intérêts, arrêt d’urgence.", dependsOn: ["controle"], level: "humain", limits: "Le mandat reste humain. L’agent ne préside pas." }),
  line({ id: "secretariat", pole: "gouvernance", title: "Secrétariat général", mission: "Tenir l’ordre du jour et les traces.", inputs: "Décisions, missions, journal.", outputs: "Projet de procès-verbal.", scope: "Association et mariages ouverts.", permissions: "Rédiger un brouillon. Ne pas convoquer.", triggers: "Décision nouvelle, assemblée demandée.", dependsOn: ["assemblee"], level: "delegue", limits: "Aucun envoi sans canal et sans accord." }),
  line({ id: "treso-agent", pole: "gouvernance", title: "Trésorerie", mission: "Lire les échéances et la séparation des flux.", inputs: "Échéanciers, encaissements de démonstration.", outputs: "Écarts, reste à encaisser, fonds prestataires.", scope: "Opérations autorisées.", permissions: "Contrôler. Ne pas virer.", triggers: "Contrôle du jour.", dependsOn: ["anomalies"], level: "automatique", limits: "Pas de relevé bancaire réel." }),
  line({ id: "coordination", pole: "gouvernance", title: "Coordination générale", mission: "Enchaîner les pôles sans boucle.", inputs: "Graphe des missions.", outputs: "Prochaine action unique.", scope: "Un mariage à la fois.", permissions: "Proposer.", triggers: "Changement d’état.", dependsOn: ["planner"], level: "automatique", limits: "Ne contacte personne." }),
  line({ id: "membres", pole: "gouvernance", title: "Gestion des membres", mission: "Lister les accès de démonstration.", inputs: "Acteurs du dossier.", outputs: "Qui voit quoi.", scope: "Association.", permissions: "Le président accorde ou retire.", triggers: "Demande d’accès.", dependsOn: ["presidence"], level: "humain", limits: "Pas d’invitation réelle." }),
  line({ id: "assemblee", pole: "gouvernance", title: "Assemblées et procès-verbaux", mission: "Préparer une assemblée, pas la tenir.", inputs: "Ordre du jour.", outputs: "Brouillon daté.", scope: "Association.", permissions: "Brouillon.", triggers: "Demande du président.", dependsOn: ["secretariat"], level: "humain", limits: "Aucun quorum inventé." }),
  line({ id: "controle", pole: "gouvernance", title: "Contrôle interne", mission: "Bloquer les conflits d’intérêts et les doubles paiements.", inputs: "Acteur, bénéficiaire, clés d’idempotence.", outputs: "Autoriser ou refuser.", scope: "Toute opération sensible.", permissions: "Refus automatique du conflit.", triggers: "Paie, changement de bénéficiaire, webhook.", dependsOn: [], level: "automatique", limits: "Ne remplace pas un commissaire aux comptes." }),
  line({ id: "planner", pole: "mariage", title: "Wedding planner", mission: "Relier besoins, dates et trous.", inputs: "Intention, date, lieu, jauge.", outputs: "Besoins ouverts.", scope: "Le mariage actif.", permissions: "Proposer.", triggers: "Intention des mariés.", dependsOn: ["coordination"], level: "automatique", limits: "Ne réserve pas." }),
  line({ id: "art", pole: "mariage", title: "Direction artistique", mission: "Confronter une intention à la palette déjà retenue.", inputs: "Vision, créations.", outputs: "Écart de style.", scope: "Création.", permissions: "Suggérer.", triggers: "Nouvelle intention créative.", dependsOn: ["memoire"], level: "delegue", limits: "Pas d’appel génératif automatique." }),
  line({ id: "ceremonie", pole: "mariage", title: "Cérémonie", mission: "Tenir l’heure et le plan B.", inputs: "Horaire, météo notée.", outputs: "Alerte de repli.", scope: "Jour J.", permissions: "Signaler.", triggers: "Date ou heure modifiée.", dependsOn: ["planner"], level: "automatique", limits: "Pas de météo live." }),
  line({ id: "reception", pole: "mariage", title: "Réception", mission: "Couvrir repas et service.", inputs: "Invités, menus.", outputs: "Besoin traiteur.", scope: "Réception.", permissions: "Suggérer un profil.", triggers: "Jauge modifiée.", dependsOn: ["traiteur"], level: "automatique", limits: "Pas de menu inventé." }),
  line({ id: "traiteur", pole: "mariage", title: "Traiteur", mission: "Comparer les profils déclarés.", inputs: "Catalogue fictif, date, budget.", outputs: "Suggestion classée sans favoritisme.", scope: "Repas.", permissions: "Suggérer.", triggers: "Besoin ouvert.", dependsOn: ["reception"], level: "automatique", limits: "Aucun restaurateur réel." }),
  line({ id: "invites", pole: "mariage", title: "Invités", mission: "Compter les présences saisies.", inputs: "Groupes.", outputs: "Écart jauge / liste.", scope: "Invités.", permissions: "Lire.", triggers: "Changement de liste.", dependsOn: ["planner"], level: "automatique", limits: "Pas d’e-mail d’invitation." }),
  line({ id: "placement", pole: "mariage", title: "Placement", mission: "Vérifier les places.", inputs: "Tables, invités.", outputs: "Manque de sièges.", scope: "Salle.", permissions: "Signaler.", triggers: "Jauge.", dependsOn: ["invites"], level: "automatique", limits: "Pas de plan de table imposé." }),
  line({ id: "musique", pole: "mariage", title: "Musique", mission: "Proposer un créneau, y compris l’offre du fondateur identifiée comme telle.", inputs: "Catalogue, date.", outputs: "Suggestion badgée si fondateur.", scope: "Musique.", permissions: "Suggérer, jamais prioriser le fondateur.", triggers: "Besoin musique.", dependsOn: ["planner"], level: "automatique", limits: "Disponibilité non déclarée = manquante, pas inventée." }),
  line({ id: "decoration", pole: "mariage", title: "Décoration", mission: "Repérer l’absence de fleurs ou de décor.", inputs: "Missions, palette.", outputs: "Poste ouvert.", scope: "Décor.", permissions: "Suggérer.", triggers: "Poste vide.", dependsOn: ["art"], level: "automatique", limits: "Pas de fleuriste réel." }),
  line({ id: "image", pole: "mariage", title: "Photographie et vidéo", mission: "Distinguer photo et vidéo.", inputs: "Catalogue.", outputs: "Deux besoins distincts.", scope: "Image.", permissions: "Suggérer.", triggers: "Besoin ouvert.", dependsOn: ["planner"], level: "automatique", limits: "Aucun studio réel affirmé." }),
  line({ id: "communication", pole: "mariage", title: "Communication", mission: "Lister les textes encore en brouillon.", inputs: "Messages.", outputs: "Manques.", scope: "Papeterie.", permissions: "Brouillon.", triggers: "Message non écrit.", dependsOn: ["secretariat"], level: "delegue", limits: "Rien n’est envoyé." }),
  line({ id: "logistique", pole: "mariage", title: "Logistique", mission: "Repérer navettes et accès.", inputs: "Notes logistiques.", outputs: "Points ouverts.", scope: "Accès.", permissions: "Signaler.", triggers: "Note incomplète.", dependsOn: ["planner"], level: "automatique", limits: "Pas de réservation de car." }),
  line({ id: "securite", pole: "mariage", title: "Sécurité", mission: "Tenir le plan B et l’accessibilité.", inputs: "Vision, plan B.", outputs: "Alerte si le repli manque.", scope: "Imprévus.", permissions: "Signaler.", triggers: "Extérieur sans repli.", dependsOn: ["ceremonie"], level: "automatique", limits: "Pas de déclaration préfectorale." }),
  line({ id: "souvenirs", pole: "mariage", title: "Souvenirs", mission: "Garder ce qui est noté.", inputs: "Notes souvenirs.", outputs: "Liste.", scope: "Mémoire.", permissions: "Lire.", triggers: "Ajout.", dependsOn: ["memoire"], level: "automatique", limits: "N’invente pas d’histoire." }),
  line({ id: "devis", pole: "administratif", title: "Devis", mission: "Préparer un devis de démonstration à partir du prix déclaré.", inputs: "Prix en centimes, échéancier.", outputs: "Devis non envoyé.", scope: "Mission.", permissions: "Calculer.", triggers: "Acceptation du profil.", dependsOn: ["facturation"], level: "automatique", limits: "Ce n’est pas une facture légale." }),
  line({ id: "facturation", pole: "administratif", title: "Facturation", mission: "Projeter les lignes, sans numéro fiscal.", inputs: "Échéancier.", outputs: "Lignes brouillon.", scope: "Mission.", permissions: "Préparer.", triggers: "Contrat de démonstration.", dependsOn: ["devis"], level: "delegue", limits: "Aucune facture officielle." }),
  line({ id: "encaissements", pole: "administratif", title: "Encaissements", mission: "Appliquer un webhook de démonstration une seule fois.", inputs: "Clé d’idempotence.", outputs: "Statut reçu ou doublon.", scope: "Échéance.", permissions: "Sandbox uniquement.", triggers: "Webhook simulé.", dependsOn: ["controle"], level: "delegue", limits: "Aucun paiement réel." }),
  line({ id: "echeanciers", pole: "administratif", title: "Échéanciers", mission: "Calculer acomptes, arrhes et soldes.", inputs: "Pourcentages, date.", outputs: "Lignes en centimes.", scope: "Mission.", permissions: "Calculer. Refuser l’incohérent.", triggers: "Prix ou date.", dependsOn: ["devis"], level: "automatique", limits: "0 % ne crée aucune transaction." }),
  line({ id: "relances", pole: "administratif", title: "Relances", mission: "Prévoir J-30 à J+7.", inputs: "Échéances, préférences.", outputs: "Relances non envoyées.", scope: "Dossier non suspendu.", permissions: "Préparer.", triggers: "Contrôle du jour.", dependsOn: ["echeanciers"], level: "delegue", limits: "Stop si payé, contesté ou arrêté." }),
  line({ id: "compta", pole: "administratif", title: "Comptabilité", mission: "Séparer chiffre d’affaires et fonds des prestataires.", inputs: "Journal de démonstration.", outputs: "CSV de mapping.", scope: "Entité choisie.", permissions: "Exporter un brouillon.", triggers: "Demande du trésorier.", dependsOn: ["treso-agent"], level: "automatique", limits: "Pas une comptabilité certifiée." }),
  line({ id: "rh", pole: "administratif", title: "Ressources humaines", mission: "Ouvrir une fiche artiste sans taux inventés.", inputs: "Identité, dates, employeur déclaré.", outputs: "Fiche incomplète assumée.", scope: "Spectacle.", permissions: "Préparer.", triggers: "Modèle salaire.", dependsOn: ["paie"], level: "humain", limits: "Aucun droit à l’intermittence calculé." }),
  line({ id: "spectacle", pole: "administratif", title: "Spectacle vivant", mission: "Vérifier si un dossier GUSO est même envisageable.", inputs: "Employeur, nature.", outputs: "Non préparé, ou liste de pièces manquantes.", scope: "Représentation.", permissions: "Ne pas déclarer.", triggers: "Fiche artiste.", dependsOn: ["rh"], level: "humain", limits: "Aucune déclaration effectuée." }),
  line({ id: "paie", pole: "administratif", title: "Préparation de la paie", mission: "Lister le brut saisi. Laisser le net vide.", inputs: "Brut déclaré.", outputs: "Net et cotisations : non calculés.", scope: "Salariés.", permissions: "Préparer. Jamais auto-approuver le président.", triggers: "Demande de paie.", dependsOn: ["controle"], level: "humain", limits: "Taux officiels non embarqués." }),
  line({ id: "contrats", pole: "administratif", title: "Contrats", mission: "Garder le contrat en brouillon tant qu’un humain n’a pas accepté.", inputs: "Devis, état.", outputs: "État contractualisé seulement après accord.", scope: "Mission.", permissions: "Ne pas signer.", triggers: "Devis accepté.", dependsOn: ["devis"], level: "humain", limits: "Pas de signature électronique." }),
  line({ id: "fiscalite", pole: "administratif", title: "Fiscalité", mission: "Refuser un reçu de don sur une prestation.", inputs: "Nature du flux.", outputs: "Reçu refusé.", scope: "Association.", permissions: "Bloquer.", triggers: "Demande de reçu.", dependsOn: ["compta"], level: "automatique", limits: "Aucun avis fiscal." }),
  line({ id: "assurances", pole: "administratif", title: "Assurances", mission: "Signaler l’absence d’attestation.", inputs: "Pièces.", outputs: "Manque.", scope: "Dossier.", permissions: "Signaler.", triggers: "Pièce absente.", dependsOn: ["controle"], level: "automatique", limits: "Pas de police inventée." }),
  line({ id: "anomalies", pole: "administratif", title: "Contrôle des anomalies", mission: "Doublons, prix incohérents, fonds mélangés.", inputs: "Journal, clés.", outputs: "Anomalies.", scope: "Tous les dossiers autorisés.", permissions: "Signaler.", triggers: "Contrôle du jour.", dependsOn: ["controle"], level: "automatique", limits: "Ne corrige pas seul." }),
  line({ id: "rapprochement", pole: "administratif", title: "Rapprochement bancaire", mission: "Comparer le journal de démonstration à lui-même.", inputs: "Lignes reçues.", outputs: "Écart interne.", scope: "Trésorerie de démonstration.", permissions: "Lire.", triggers: "Webhook.", dependsOn: ["compta"], level: "automatique", limits: "Aucun relevé Revolut ni banque." }),
  line({ id: "memoire", pole: "mariage", title: "Mémoire", mission: "Coordonnateur existant : garder la vision.", inputs: "Vision.", outputs: "Contradictions.", scope: "Mariage.", permissions: "Lire.", triggers: "Modification.", dependsOn: [], level: "automatique", limits: "Ne devine pas." }),
];

export type CatalogProvider = {
  id: string;
  name: string;
  role: string;
  city: string;
  skills: string[];
  priceCents: number;
  available: string[];
  model: PayModel;
  founder: boolean;
  fictional: true;
};

/** Profils de démonstration. Aucun n’est un professionnel réel contacté. */
export const CATALOG: CatalogProvider[] = [
  { id: "p-saisons", name: "Atelier des saisons", role: "Traiteur", city: "Aix-en-Provence", skills: ["repas"], priceCents: 920000, available: ["2027-09-19"], model: "direct", founder: false, fictional: true },
  { id: "p-branche", name: "Atelier Branche", role: "Fleurs", city: "Salon-de-Provence", skills: ["décor"], priceCents: 180000, available: ["2027-09-19"], model: "direct", founder: false, fictional: true },
  { id: "p-lina", name: "Studio Lina", role: "Photo", city: "Marseille", skills: ["photo"], priceCents: 240000, available: ["2027-09-19"], model: "direct", founder: false, fictional: true },
  { id: "p-silence", name: "Maison du silence", role: "Musique", city: "Arles", skills: ["musique"], priceCents: 90000, available: ["2027-09-19"], model: "direct", founder: false, fictional: true },
  { id: "p-mez", name: "Matt Mez Sax", role: "Musique", city: "Arles", skills: ["musique"], priceCents: 120000, available: [], model: "salaire", founder: true, fictional: true },
  { id: "p-lin", name: "Table et lin", role: "Décoration", city: "Avignon", skills: ["décor"], priceCents: 70000, available: ["2027-09-19"], model: "direct", founder: false, fictional: true },
  { id: "p-claire", name: "Voiture claire", role: "Logistique", city: "Aix-en-Provence", skills: ["transport"], priceCents: 45000, available: ["2027-09-19"], model: "direct", founder: false, fictional: true },
  { id: "p-gardien", name: "Gardien du jardin", role: "Sécurité", city: "Salon-de-Provence", skills: ["sécurité"], priceCents: 35000, available: [], model: "organisateur", founder: false, fictional: true },
  { id: "p-plume", name: "Plume courte", role: "Communication", city: "Paris", skills: ["texte"], priceCents: 25000, available: ["2027-09-19"], model: "direct", founder: false, fictional: true },
  { id: "p-lente", name: "Image lente", role: "Vidéo", city: "Marseille", skills: ["vidéo"], priceCents: 160000, available: ["2027-09-19"], model: "direct", founder: false, fictional: true },
  { id: "p-rite", name: "Rite simple", role: "Cérémonie", city: "Aix-en-Provence", skills: ["cérémonie"], priceCents: 60000, available: ["2027-09-19"], model: "direct", founder: false, fictional: true },
  { id: "p-collines", name: "Orchestre des collines", role: "Musique", city: "Apt", skills: ["musique"], priceCents: 150000, available: ["2027-09-18"], model: "direct", founder: false, fictional: true },
];

export function scoreProvider(provider: CatalogProvider, need: { role: string; dateISO: string; place: string }): { score: number; missing: string[] } {
  const missing: string[] = [];
  let score = 0;
  if (provider.role === need.role || provider.skills.some((skill) => need.role.toLowerCase().includes(skill))) score += 2;
  else missing.push("Le métier déclaré ne correspond pas.");
  if (need.place.toLowerCase().includes(provider.city.toLowerCase().slice(0, 4)) || /provence/i.test(need.place)) score += 1;
  else missing.push("Localisation éloignée de celle déclarée.");
  if (provider.available.includes(need.dateISO)) score += 1;
  else missing.push("Disponibilité non déclarée pour cette date.");
  return { score, missing };
}

export function rankProviders(need: { role: string; dateISO: string; place: string }, catalog: CatalogProvider[] = CATALOG): Array<CatalogProvider & { score: number; missing: string[] }> {
  return catalog
    .map((provider) => ({ ...provider, ...scoreProvider(provider, need) }))
    .filter((provider) => provider.score >= 2)
    .sort((a, b) => b.score - a.score || a.priceCents - b.priceCents || a.name.localeCompare(b.name, "fr"));
}

const TEMPLATES: Record<string, SchedulePart[]> = {
  none: [{ percent: 0, offsetDays: -120, kind: "acompte" }],
  p30: [
    { percent: 30, offsetDays: -120, kind: "acompte" },
    { percent: 70, offsetDays: 0, kind: "solde" },
  ],
  p50: [
    { percent: 50, offsetDays: -120, kind: "acompte" },
    { percent: 50, offsetDays: 0, kind: "solde" },
  ],
  p100: [{ percent: 100, offsetDays: -120, kind: "acompte" }],
  three: [
    { percent: 30, offsetDays: -120, kind: "acompte" },
    { percent: 30, offsetDays: -90, kind: "echeance" },
    { percent: 40, offsetDays: -7, kind: "solde" },
  ],
  after: [{ percent: 100, offsetDays: 1, kind: "echeance" }],
  arrhes30: [
    { percent: 30, offsetDays: -120, kind: "arrhes" },
    { percent: 70, offsetDays: 0, kind: "solde" },
  ],
};

export function templateParts(name: keyof typeof TEMPLATES): SchedulePart[] {
  return TEMPLATES[name].map((part) => ({ ...part }));
}

export function missionFromProvider(provider: CatalogProvider, wedding: { id: string; dateISO: string; place: string }, parts: SchedulePart[], at: string): Mission | { error: string } {
  const ranked = scoreProvider(provider, { role: provider.role, dateISO: wedding.dateISO, place: wedding.place });
  const built = buildSchedule(provider.priceCents, parts, wedding.dateISO, `${wedding.id}:${provider.id}`);
  if (!built.ok) return { error: built.reason };
  return {
    id: `m-${provider.id}`,
    providerId: provider.id,
    role: provider.role,
    state: "suggestion",
    why: `${provider.name} correspond au rôle ${provider.role}. ${ranked.missing.join(" ") || "Critères déclarés couverts."}`.trim(),
    missing: ranked.missing,
    priceCents: provider.priceCents,
    model: provider.model,
    parts,
    installments: built.rows,
    founder: provider.founder,
    fictional: true,
    history: [{ at, state: "suggestion", note: "Suggestion seulement. Aucune réservation." }],
  };
}

const NEXT: Record<MissionState, MissionState[]> = {
  suggestion: ["a_autoriser", "refusee"],
  a_autoriser: ["invitation_envoyee", "refusee"],
  invitation_envoyee: ["consultee", "refusee"],
  consultee: ["acceptee", "refusee", "contre_proposition"],
  contre_proposition: ["devis_accepte", "refusee"],
  acceptee: ["devis_accepte", "refusee"],
  devis_accepte: ["contractualisee", "refusee"],
  contractualisee: ["acompte_recu", "realisee"],
  acompte_recu: ["realisee"],
  realisee: ["solde_regle"],
  solde_regle: ["cloturee"],
  cloturee: [],
  refusee: [],
};

export function moveMission(mission: Mission, state: MissionState, note: string, at: string): Mission | { error: string } {
  if (!NEXT[mission.state].includes(state)) return { error: `Passage impossible de ${mission.state} vers ${state}.` };
  if (state === "invitation_envoyee") {
    return {
      ...mission,
      state,
      history: [...mission.history, { at, state, note: "Demande notée. Aucun message n’est parti : aucun service n’est configuré." }],
    };
  }
  return { ...mission, state, history: [...mission.history, { at, state, note }] };
}

export function artistSheet(input: { name: string; craft: string; status: string; employer: string; eligibleEmployer: boolean; dates: string; place: string; nature: string; grossCents: number | null }) {
  const guso = input.eligibleEmployer && /spectacle|représentation|representation/i.test(input.nature) ? "checklist" : "non_prepare";
  return {
    identity: input.name,
    craft: input.craft,
    declaredStatus: input.status,
    employer: input.employer,
    dates: input.dates,
    place: input.place,
    nature: input.nature,
    grossCents: input.grossCents,
    netCents: null as null,
    contributionsCents: null as null,
    employerCostCents: null as null,
    expensesNote: "Frais à justifier. Aucun barème embarqué.",
    documents: ["Identité", "Statut déclaré", "Dates", "Lieu", "Nature"],
    formality: "Aucune déclaration effectuée.",
    guso,
    gusoNote: guso === "checklist" ? "Pièces à réunir. Dossier non déposé." : "GUSO non préparé : employeur ou activité non confirmés comme éligibles.",
    limit: "Taux sociaux, droits à l’intermittence et bulletins officiels ne sont pas calculés ici.",
  };
}

export const FOUNDERS = {
  legalName: "Matthieu Laurent Lecointre",
  artistName: "Matt Mez Sax",
  role: "Président fondateur et coordinateur général",
  pointZero: true,
} as const;
