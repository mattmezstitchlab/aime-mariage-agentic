export const DOMAIN_IDS = [
  "calendrier",
  "invites",
  "tables",
  "budget",
  "cagnotte",
  "prestataires",
  "contrats",
  "logistique",
  "musique",
  "messages",
  "souvenirs",
  "securite",
] as const;

export type DomainId = (typeof DOMAIN_IDS)[number];

export const SPECIALIST_IDS = ["Budget", "Planning", "Décisions", "Mémoire"] as const;
export type SpecialistId = (typeof SPECIALIST_IDS)[number];

export type CycleStep =
  | "observer"
  | "comprendre"
  | "anticiper"
  | "simuler"
  | "coordonner"
  | "proposer"
  | "verifier"
  | "memoriser";

export type Expense = {
  id: string;
  name: string;
  planned: number;
  committed: number;
  paid: number;
  note: string;
  scalesWithGuests: boolean;
  flexible: boolean;
  unit?: number;
};

export type Task = {
  id: string;
  title: string;
  category: string;
  due: string;
  owner: string;
  done: boolean;
  domain: DomainId;
};

export type Decision = {
  id: string;
  title: string;
  category: string;
  date: string;
  status: "Validée" | "À trancher";
  context: string;
  options: string;
};

export type GuestParty = {
  id: string;
  name: string;
  count: number;
  confirmed: number;
  declined: number;
  tableId: string;
  dietary: string;
};

export type SeatTable = { id: string; name: string; seats: number };

export type MissionState =
  | "suggestion"
  | "a_autoriser"
  | "invitation_envoyee"
  | "consultee"
  | "acceptee"
  | "refusee"
  | "contre_proposition"
  | "devis_accepte"
  | "contractualisee"
  | "acompte_recu"
  | "realisee"
  | "solde_regle"
  | "cloturee";

export type PayModel = "direct" | "organisateur" | "salaire";

export type InstallmentStatus = "prevue" | "exigee" | "recue" | "remboursee" | "annulee";

export type MoneyKind = "acompte" | "arrhes" | "echeance" | "solde";

export type SchedulePart = { percent: number; offsetDays: number; kind: MoneyKind };

export type Installment = {
  id: string;
  due: string;
  amountCents: number;
  kind: MoneyKind;
  status: InstallmentStatus;
  key: string;
};

export type Mission = {
  id: string;
  providerId: string;
  role: string;
  state: MissionState;
  why: string;
  missing: string[];
  priceCents: number;
  model: PayModel;
  parts: SchedulePart[];
  installments: Installment[];
  founder: boolean;
  /** Toujours vrai : aucun professionnel réel n’est affirmé. */
  fictional: true;
  counterCents?: number;
  history: { at: string; state: MissionState; note: string }[];
};

export type AgencyFile = {
  halted: boolean;
  missions: Mission[];
  appliedKeys: string[];
  reminded: string[];
  dispute: boolean;
  /** Reçus fiscaux de don désactivés tant que l’éligibilité n’est pas confirmée. */
  solidarityFiscal: false;
};

export type VendorReply = "en attente" | "acceptée" | "refusée";

export type VendorSuggestion = {
  by: "flotte";
  pitch: string;
  reply: VendorReply;
  /** Nom proposé quand le poste est encore « À choisir ». */
  proposedName?: string;
};

export type Vendor = {
  id: string;
  name: string;
  role: string;
  status: "confirmé" | "option" | "manquant" | "indisponible";
  cost: number;
  from: string;
  until: string;
  critical: boolean;
  /** Participation suggérée par la flotte. Absent : hors file d’attente. */
  suggestion?: VendorSuggestion;
};

export type Contract = {
  id: string;
  vendorId: string;
  title: string;
  status: "brouillon" | "envoyé" | "signé";
  amount: number;
  note: string;
};

export type NoteItem = {
  id: string;
  title: string;
  status: string;
  note: string;
  domain: DomainId;
};

export type BeatTrack = "ceremonie" | "prestataires" | "logistique" | "alertes";

export type Beat = {
  id: string;
  time: string;
  title: string;
  track: BeatTrack;
  owner: string;
};

export type Creation = {
  id: string;
  kind: string;
  title: string;
  body: string;
  palette: string;
  status: "proposé" | "retenu";
  source: "déterministe" | "génératif";
};

export type JournalEntry = { id: string; at: string; reason: string; summary: string };

export type CalcEntry = { id: string; at: string; step: CycleStep; detail: string };

export type Effect = {
  summary: string;
  deltas: { label: string; before: string; after: string }[];
};

export type CivilPieceStatus = "manquant" | "préparé" | "à confirmer" | "non requis";
export type CivilPieceKind = "civil" | "contrat_mariage" | "prestataire" | "personnel";
export type CivilPiece = { id: string; label: string; kind: CivilPieceKind; status: CivilPieceStatus };
export type RegimeId = "non_indique" | "legal" | "separation" | "amenagee" | "universelle" | "participation";
export type PrivateConsult = { asked: boolean; violence: boolean };
export type PrivateSide = { notes: string[]; consult: PrivateConsult | null };
export type ShareGrant = { id: string; from: "a" | "b"; key: string; revoked: boolean };
export type CivilFile = {
  regime: RegimeId;
  pieces: CivilPiece[];
  appointment: string;
  shares: ShareGrant[];
  a: PrivateSide;
  b: PrivateSide;
};

export type Wedding = {
  id: string;
  title: string;
  dateISO: string;
  dateLabel: string;
  place: string;
  venueCapacity: number;
  guestsTarget: number;
  tableSize: number;
  budgetEnvelope: number;
  vision: string;
  accessibility: boolean;
  outdoor: boolean;
  weatherRisk: "aucun" | "noté" | "pluie";
  planB: string;
  ceremonyStart: string;
  curfew: string;
  potGoal: number;
  potCollected: number;
  expenses: Expense[];
  tasks: Task[];
  decisions: Decision[];
  parties: GuestParty[];
  tables: SeatTable[];
  vendors: Vendor[];
  contracts: Contract[];
  logistics: NoteItem[];
  music: NoteItem[];
  messages: NoteItem[];
  souvenirs: NoteItem[];
  timeline: Beat[];
  creations: Creation[];
  /** Titulaires du comité. Absent : la flotte reprend les titulaires de démonstration. */
  roles?: { id: string; holder: string }[];
  journal: JournalEntry[];
  calcLog: CalcEntry[];
  lastEffect: Effect | null;
  /** Dossier d’agence. Absent des archives anciennes : la flotte propose, rien n’est engagé. */
  agency?: AgencyFile;
  /** Dossier civil préparatoire. Absent : rien n’est encore indiqué. */
  civil?: CivilFile;
};

export type Library = {
  version: 2;
  activeId: string;
  consent: boolean;
  weddings: Wedding[];
};

export type Hypothesis =
  | { type: "guests"; value: number }
  | { type: "budget"; delta: number }
  | { type: "delay"; minutes: number }
  | { type: "vendor"; vendorId: string }
  | { type: "weather" };

export type Alert = {
  id: string;
  severity: "info" | "watch" | "blocking";
  domain: DomainId;
  specialist: SpecialistId;
  title: string;
  why: string;
  data: string;
  consequences: string;
  solutions: string;
  next: string;
};

export type SpecialistReport = {
  finding: string;
  evidence: string;
  suggestion: string;
  domains: DomainId[];
  inputs: string;
  outputs: string;
  permissions: string;
  limits: string;
};

export type RoleSeat = {
  id: string;
  title: string;
  bench: "bureau" | "commission";
  specialist: SpecialistId;
  domains: DomainId[];
  mandate: string;
  holder: string;
  vacant: boolean;
  finding: string;
  next: string;
  permissions: string;
  limits: string;
};

export type Assessment = {
  planned: number;
  committed: number;
  paid: number;
  remainingPay: number;
  margin: number;
  over: boolean;
  guests: number;
  listedGuests: number;
  meals: number;
  seats: number;
  tablesNeeded: number;
  catering: number;
  perGuest: number;
  openDecisions: number;
  openTasks: number;
  days: number | null;
  alerts: Alert[];
  specialists: Record<SpecialistId, SpecialistReport>;
  roles: RoleSeat[];
  contradictions: string[];
};

export type Solution = {
  id: string;
  title: string;
  costDelta: number;
  timeNote: string;
  humanNote: string;
  preference: string;
  summary: string;
};

export type Simulation = {
  hypothesis: Hypothesis;
  label: string;
  draft: Wedding;
  before: Assessment;
  after: Assessment;
  chain: DomainId[];
  assumptions: string[];
  missing: string[];
  solutions: Solution[];
};

export type Intent =
  | { kind: "simulate"; hypothesis: Hypothesis; label: string }
  | { kind: "create"; theme: string; label: string }
  | { kind: "ask"; topic: string; label: string };

export type FieldStatus = "confirmé" | "déduit" | "proposé" | "manquant";

export type GenesisField = { key: string; label: string; value: string; status: FieldStatus };

export type ScenarioId = "economique" | "equilibre" | "experience";

export type GenesisResult = {
  source: string;
  fields: GenesisField[];
  scenarios: { id: ScenarioId; title: string; guests: number; budget: number; note: string }[];
  missions: { title: string; domain: DomainId; due: string }[];
};

export type Proposal = {
  kind: string;
  title: string;
  body: string;
  palette: string;
  constraints: string[];
};
