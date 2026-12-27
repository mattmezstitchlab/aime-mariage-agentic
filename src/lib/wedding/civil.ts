import type { CivilFile, CivilPiece, RegimeId, Wedding } from "./types.ts";

export type Viewer = "a" | "b" | "president" | "agent";
export type SourceKind = "fiche" | "instrument";

export type LawEntry = {
  id: string;
  title: string;
  publisher: string;
  url: string;
  jurisdiction: "France" | "Europe" | "International";
  articles: string;
  pageVerified: string;
  checked: "2026-12-27";
  sourceKind: SourceKind;
  level: "information";
  statement: string;
};

const FICHE_MAX_DAYS = 548;

export const LAW: LawEntry[] = [
  {
    id: "sp-f930",
    title: "Mariage en France",
    publisher: "Service-Public, Direction de l’information légale et administrative",
    url: "https://www.service-public.fr/particuliers/vosdroits/F930",
    jurisdiction: "France",
    articles: "Code civil, articles 63 à 76, 143 à 164, 165 à 171, 172 à 179, tels que cités par la fiche",
    pageVerified: "2026-10-28",
    checked: "2026-12-27",
    sourceKind: "fiche",
    level: "information",
    statement: "La fiche décrit le dossier, les bans, l’audition et la célébration. Elle ne remplace pas la mairie.",
  },
  {
    id: "sp-f835",
    title: "Mariage sans contrat : communauté réduite aux acquêts",
    publisher: "Service-Public, Direction de l’information légale et administrative",
    url: "https://www.service-public.fr/particuliers/vosdroits/F835",
    jurisdiction: "France",
    articles: "Régime légal, fiche vérifiée le 27 avril 2026",
    pageVerified: "2026-04-27",
    checked: "2026-12-27",
    sourceKind: "fiche",
    level: "information",
    statement: "Sans contrat, les époux sont d’office sous le régime de la communauté réduite aux acquêts.",
  },
  {
    id: "sp-f948",
    title: "Contrat de mariage",
    publisher: "Service-Public, Direction de l’information légale et administrative",
    url: "https://www.service-public.fr/particuliers/vosdroits/F948",
    jurisdiction: "France",
    articles: "Code civil, articles 1387 à 1399-6, 1497, 1526, 1536 à 1543, 1569 à 1581, tels que cités par la fiche",
    pageVerified: "2026-01-27",
    checked: "2026-12-27",
    sourceKind: "fiche",
    level: "information",
    statement: "Le recours à un notaire est obligatoire pour un contrat. La fiche nomme la séparation de biens, la communauté d’acquêts aménagée, la communauté universelle et la participation aux acquêts.",
  },
  {
    id: "dudh-16",
    title: "Déclaration universelle des droits de l’homme, article 16",
    publisher: "Nations unies",
    url: "https://www.un.org/fr/about-us/universal-declaration-of-human-rights",
    jurisdiction: "International",
    articles: "Article 16",
    pageVerified: "1948-12-10",
    checked: "2026-12-27",
    sourceKind: "instrument",
    level: "information",
    statement: "L’article 16 énonce un droit de se marier et de fonder une famille. En France, les conditions applicables se lisent dans le Code civil, pas dans une paraphrase.",
  },
  {
    id: "cedh-8-12",
    title: "Convention européenne des droits de l’homme, articles 8 et 12",
    publisher: "Conseil de l’Europe",
    url: "https://www.echr.coe.int/documents/d/echr/convention_FRA.pdf",
    jurisdiction: "Europe",
    articles: "Articles 8 et 12",
    pageVerified: "1950-11-04",
    checked: "2026-12-27",
    sourceKind: "instrument",
    level: "information",
    statement: "L’article 8 protège la vie privée et familiale. L’article 12 vise le droit de se marier selon les lois nationales.",
  },
  {
    id: "rgpd",
    title: "Règlement (UE) 2016/679",
    publisher: "Union européenne",
    url: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679",
    jurisdiction: "Europe",
    articles: "Règlement général sur la protection des données",
    pageVerified: "2016-04-27",
    checked: "2026-12-27",
    sourceKind: "instrument",
    level: "information",
    statement: "Les notes privées de cette démonstration restent sur l’appareil. Aucun traitement distant n’est branché.",
  },
];

export function sourceUsable(entry: LawEntry, today = "2026-12-27"): boolean {
  if (!entry.url.startsWith("https://")) return false;
  if (entry.sourceKind === "instrument") return true;
  const age = (Date.parse(today) - Date.parse(entry.pageVerified)) / 86_400_000;
  return age >= 0 && age <= FICHE_MAX_DAYS;
}

export function liveSources(today = "2026-12-27"): LawEntry[] {
  return LAW.filter((entry) => sourceUsable(entry, today));
}

const BASE_PIECES: Omit<CivilPiece, "status">[] = [
  { id: "id-a", label: "Pièce d’identité de A, original et copie", kind: "civil" },
  { id: "id-b", label: "Pièce d’identité de B, original et copie", kind: "civil" },
  { id: "dom-a", label: "Justificatif de domicile de A, de plus d’un mois", kind: "civil" },
  { id: "dom-b", label: "Justificatif de domicile de B, de plus d’un mois", kind: "civil" },
  { id: "naissance", label: "Acte de naissance, seulement si la mairie le demande", kind: "civil" },
  { id: "temoins", label: "Identité des témoins", kind: "civil" },
  { id: "notaire", label: "Certificat du notaire, si un contrat est signé", kind: "contrat_mariage" },
  { id: "prestataires", label: "Contrats de prestataires, distincts du mariage civil", kind: "prestataire" },
  { id: "personnel", label: "Engagements personnels notés par les mariés", kind: "personnel" },
];

export function blankCivil(): CivilFile {
  return {
    regime: "non_indique",
    appointment: "",
    shares: [],
    a: { notes: [], consult: null },
    b: { notes: [], consult: null },
    pieces: BASE_PIECES.map((piece) => ({
      ...piece,
      status: piece.id === "naissance" ? "à confirmer" : piece.id === "notaire" ? "non requis" : "manquant",
    })),
  };
}

export function civilOf(wedding: Wedding): CivilFile {
  return wedding.civil ?? blankCivil();
}

export function regimeNeedsNotary(regime: RegimeId): boolean {
  return regime !== "non_indique" && regime !== "legal";
}

export function withRegime(wedding: Wedding, regime: RegimeId): Wedding {
  const civil = civilOf(wedding);
  const pieces = civil.pieces.map((piece) => (piece.id === "notaire" ? { ...piece, status: regimeNeedsNotary(regime) && piece.status === "non requis" ? "manquant" : regimeNeedsNotary(regime) ? piece.status : "non requis" } : piece));
  return { ...wedding, civil: { ...civil, regime, pieces } };
}

export function withPiece(wedding: Wedding, id: string, status: CivilPiece["status"]): Wedding {
  const civil = civilOf(wedding);
  return { ...wedding, civil: { ...civil, pieces: civil.pieces.map((piece) => (piece.id === id ? { ...piece, status } : piece)) } };
}

export function withAppointment(wedding: Wedding, appointment: string): Wedding {
  return { ...wedding, civil: { ...civilOf(wedding), appointment } };
}

export function writePrivate(wedding: Wedding, who: "a" | "b", note: string): Wedding {
  const civil = civilOf(wedding);
  const side = civil[who];
  return { ...wedding, civil: { ...civil, [who]: { ...side, notes: [...side.notes, note] } } };
}

export function askConsult(wedding: Wedding, who: "a" | "b", violence: boolean): Wedding {
  const civil = civilOf(wedding);
  return { ...wedding, civil: { ...civil, [who]: { ...civil[who], consult: { asked: true, violence } } } };
}

export function grantShare(wedding: Wedding, from: "a" | "b", key: string): Wedding {
  const civil = civilOf(wedding);
  return { ...wedding, civil: { ...civil, shares: [...civil.shares, { id: `share-${civil.shares.length + 1}`, from, key, revoked: false }] } };
}

export function revokeShare(wedding: Wedding, id: string): Wedding {
  const civil = civilOf(wedding);
  return { ...wedding, civil: { ...civil, shares: civil.shares.map((share) => (share.id === id ? { ...share, revoked: true } : share)) } };
}

export function canSee(file: CivilFile, viewer: Viewer, owner: "a" | "b", key: string): boolean {
  if (viewer === owner) return true;
  if (viewer === "president" || viewer === "agent") return false;
  return file.shares.some((share) => share.from === owner && share.key === key && !share.revoked);
}

export function visibleCivil(file: CivilFile, viewer: Viewer) {
  const own = viewer === "a" || viewer === "b" ? file[viewer] : null;
  const other = viewer === "a" ? "b" : viewer === "b" ? "a" : null;
  const sharedNotes = other && canSee(file, viewer, other, "notes") ? file[other].notes : [];
  return {
    pieces: file.pieces,
    regime: file.regime,
    appointment: file.appointment,
    notes: [...(own?.notes ?? []), ...sharedNotes],
    consult: own?.consult ?? null,
    otherConsultVisible: false,
    mediation: own?.consult?.violence ? "refusée" : "jamais imposée",
  };
}

export function exportDossier(wedding: Wedding): string {
  const file = civilOf(wedding);
  const lines = [
    "DOSSIER PRÉPARATOIRE",
    "Ce texte n’est ni un acte d’état civil, ni un contrat de mariage, ni un conseil.",
    "Seule la mairie, le notaire ou l’avocat saisi peut lui donner une suite officielle.",
    `Régime indiqué dans l’outil : ${file.regime}.`,
    file.appointment ? `Rendez-vous noté : ${file.appointment}.` : "Aucun rendez-vous noté.",
    ...file.pieces.map((piece) => `${piece.kind} · ${piece.label} · ${piece.status}`),
  ];
  return lines.join("\n");
}

export function regimeStatement(regime: RegimeId, today = "2026-12-27"): { text: string; suspended: boolean } {
  const legal = LAW.find((entry) => entry.id === "sp-f835");
  const contract = LAW.find((entry) => entry.id === "sp-f948");
  if (!legal || !contract || !sourceUsable(legal, today) || !sourceUsable(contract, today)) {
    return { text: "Conclusion suspendue : une fiche officielle est absente ou trop ancienne.", suspended: true };
  }
  if (regime === "non_indique") return { text: "Rien n’est choisi dans l’outil. Sans contrat, la fiche F835 indique la communauté réduite aux acquêts.", suspended: false };
  if (regime === "legal") return { text: legal.statement, suspended: false };
  const detail: Record<Exclude<RegimeId, "non_indique" | "legal">, string> = {
    separation: "Séparation de biens : la fiche indique que les patrimoines restent séparés.",
    amenagee: "Communauté d’acquêts aménagée : la fiche indique une communauté dont certaines clauses sont modifiées.",
    universelle: "Communauté universelle : la fiche indique que les biens présents et à venir sont communs, avec ou sans clause d’attribution intégrale.",
    participation: "Participation aux acquêts : la fiche indique un fonctionnement proche de la séparation pendant le mariage, puis une créance au moment de la dissolution.",
  };
  return { text: `${detail[regime]} Un notaire est obligatoire. Aucun n’est contacté.`, suspended: false };
}

export type CivilReading = {
  status: "disponible" | "en_veille" | "information_manquante" | "validation_attendue" | "mission_terminee" | "bloque" | "non_implemente" | "proposition_disponible";
  result: string;
  next: string;
  blockedBy: string | null;
  needsHuman: boolean;
  conflict: boolean;
};

export function readCivilAgent(id: string, wedding: Wedding): CivilReading {
  const file = civilOf(wedding);
  const missing = file.pieces.filter((piece) => piece.status === "manquant").length;
  const statement = regimeStatement(file.regime);
  const quiet = {
    status: "disponible" as const,
    result: "Les demandes privées ne sont pas lisibles dans la flotte commune.",
    next: "Les ouvrir seulement dans l’espace de la personne concernée.",
    blockedBy: null,
    needsHuman: false,
    conflict: false,
  };
  if (id === "etatcivil") {
    return missing ? { status: "information_manquante", result: `${missing} pièces encore manquantes. Rien n’est déposé.`, next: "Préparer la liste. La mairie n’est pas connectée.", blockedBy: null, needsHuman: true, conflict: false } : { status: "mission_terminee", result: "Les pièces suivies sont préparées ou non requises. Ce n’est pas un dépôt.", next: "Vérifier avec la mairie.", blockedBy: null, needsHuman: true, conflict: false };
  }
  if (id === "administration") return { status: "en_veille", result: "Les bans et l’audition se font à la mairie. AIME ne les publie pas.", next: "Noter un rendez-vous, sans l’inventer comme obtenu.", blockedBy: "Mairie non connectée", needsHuman: true, conflict: false };
  if (id === "notariat") {
    return regimeNeedsNotary(file.regime)
      ? { status: "validation_attendue", result: "Un contrat est indiqué. Le notaire est obligatoire et n’est pas contacté.", next: "Remettre le certificat seulement lorsqu’il existe.", blockedBy: "Notaire non connecté", needsHuman: true, conflict: false }
      : { status: "en_veille", result: "Pas de contrat indiqué. Aucun notaire n’est saisi.", next: "Rester en veille.", blockedBy: null, needsHuman: false, conflict: false };
  }
  if (id === "regimes") return { status: statement.suspended ? "bloque" : "proposition_disponible", result: statement.text, next: "Aucun régime n’est opposable depuis cet outil.", blockedBy: statement.suspended ? "Source suspendue" : null, needsHuman: true, conflict: false };
  if (id === "patrimoine") return { status: "en_veille", result: "Aucun inventaire chiffré. Pas d’estimation.", next: "Noter des biens seulement comme préparation.", blockedBy: null, needsHuman: false, conflict: false };
  if (id === "droits") {
    const live = liveSources().length;
    return live === LAW.length
      ? { status: "mission_terminee", result: `${live} sources datées, encore utilisables. Information générale seulement.`, next: "Relire la fiche avant une conclusion.", blockedBy: null, needsHuman: false, conflict: false }
      : { status: "bloque", result: "Au moins une source n’est plus utilisable.", next: "Suspendre la conclusion concernée.", blockedBy: "Source à revérifier", needsHuman: true, conflict: false };
  }
  if (id === "protection" || id === "separation") return quiet;
  if (id === "assistance") return { status: "non_implemente", result: "La mise en relation avec un professionnel n’est pas connectée.", next: "Préparer un dossier, ne pas l’envoyer.", blockedBy: "Annuaire non connecté", needsHuman: true, conflict: false };
  if (id === "mediation") return { status: "disponible", result: "La médiation n’est jamais imposée. Une contrainte ou une violence la rend indisponible, sans le dire ici.", next: "Ne pas proposer de médiation depuis la flotte commune.", blockedBy: null, needsHuman: false, conflict: false };
  if (id === "succession") return { status: "information_manquante", result: "Aucune disposition successorale. Information générale seulement.", next: "Renvoyer vers le notaire. Ne pas rédiger d’acte.", blockedBy: null, needsHuman: true, conflict: false };
  if (id === "veille") return { status: liveSources().length === LAW.length ? "mission_terminee" : "bloque", result: `Vérifiées le 27 décembre 2026. ${liveSources().length} sources utilisables sur ${LAW.length}.`, next: "Ne pas conclure sur une fiche périmée.", blockedBy: null, needsHuman: false, conflict: false };
  return quiet;
}

export const PARTNERS = [
  { id: "mairie", label: "Mairie", state: "non connectée" },
  { id: "notaire", label: "Notaire", state: "non connecté" },
  { id: "avocat", label: "Avocat", state: "non connecté" },
] as const;
