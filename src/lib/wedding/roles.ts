import type { Alert, DomainId, RoleSeat, SpecialistId, Wedding } from "./types.ts";

export const ROLE_IDS = [
  "presidence",
  "secretariat",
  "tresorerie",
  "coordination",
  "invites",
  "ceremonie",
  "reception",
  "tables",
  "decoration",
  "musique",
  "communication",
  "logistique",
  "souvenirs",
  "imprevus",
  "contrats",
  "cagnotte",
] as const;

export type { RoleSeat };

export type RoleId = (typeof ROLE_IDS)[number];

const PERMISSIONS = "On nomme une personne. Le rôle ne lui écrit pas, ne signe pas et ne paie pas.";
const LIMITS = "Un poste vacant n’est pas un prestataire. Le pourvoir ne crée ni contrat, ni message, ni paiement.";

type Spec = Omit<RoleSeat, "holder" | "vacant" | "finding" | "next" | "permissions" | "limits"> & { fallback: string };

const CATALOG: Spec[] = [
  { id: "presidence", title: "Présidence", bench: "bureau", specialist: "Mémoire", domains: ["souvenirs", "securite"], mandate: "Vision, arbitrages finaux, ton du mariage.", fallback: "Camille & Gabriel" },
  { id: "secretariat", title: "Secrétariat", bench: "bureau", specialist: "Décisions", domains: ["messages"], mandate: "Décisions, comptes rendus, faire-part.", fallback: "" },
  { id: "tresorerie", title: "Trésorerie", bench: "bureau", specialist: "Budget", domains: ["budget", "cagnotte"], mandate: "Enveloppe, engagements, reste à payer.", fallback: "Camille" },
  { id: "coordination", title: "Coordination", bench: "bureau", specialist: "Planning", domains: ["calendrier", "logistique"], mandate: "Calendrier, jour J, enchaînements.", fallback: "Gabriel" },
  { id: "invites", title: "Invités", bench: "commission", specialist: "Mémoire", domains: ["invites"], mandate: "Liste, RSVP, régimes, jauge.", fallback: "" },
  { id: "ceremonie", title: "Cérémonie", bench: "commission", specialist: "Planning", domains: ["calendrier"], mandate: "Rite, horaire, repli météo.", fallback: "Gabriel" },
  { id: "reception", title: "Réception", bench: "commission", specialist: "Budget", domains: ["prestataires", "budget"], mandate: "Repas, boissons, prestataire.", fallback: "" },
  { id: "tables", title: "Placement", bench: "commission", specialist: "Planning", domains: ["tables"], mandate: "Tables, places, plan de salle.", fallback: "" },
  { id: "decoration", title: "Décoration", bench: "commission", specialist: "Planning", domains: ["prestataires"], mandate: "Fleurs, scénographie, palette.", fallback: "" },
  { id: "musique", title: "Musique", bench: "commission", specialist: "Planning", domains: ["musique"], mandate: "Cérémonie, dîner, danse.", fallback: "Gabriel" },
  { id: "communication", title: "Communication", bench: "commission", specialist: "Décisions", domains: ["messages"], mandate: "Faire-part, infos pratiques, site.", fallback: "" },
  { id: "logistique", title: "Logistique", bench: "commission", specialist: "Planning", domains: ["logistique"], mandate: "Transports, hébergements, accès.", fallback: "" },
  { id: "souvenirs", title: "Souvenirs", bench: "commission", specialist: "Mémoire", domains: ["souvenirs"], mandate: "Photos, livre, ce qu’on garde.", fallback: "" },
  { id: "imprevus", title: "Vigilance", bench: "commission", specialist: "Mémoire", domains: ["securite"], mandate: "Plan B, accessibilité, imprévus.", fallback: "Camille" },
  { id: "contrats", title: "Engagements", bench: "commission", specialist: "Décisions", domains: ["contrats"], mandate: "Relire les contrats. Ne pas les envoyer.", fallback: "" },
  { id: "cagnotte", title: "Cagnotte", bench: "commission", specialist: "Budget", domains: ["cagnotte"], mandate: "Objectif et montant déjà indiqué.", fallback: "" },
];

export function roleSeats(w: Wedding, alerts: Alert[] = []): RoleSeat[] {
  const explicit = Array.isArray(w.roles);
  const holders = new Map((w.roles ?? []).map((seat) => [seat.id, seat.holder.trim()]));
  return CATALOG.map((role) => {
    const holder = explicit ? holders.get(role.id) ?? "" : role.fallback;
    const related = alerts.filter((alert) => role.domains.includes(alert.domain));
    const openTasks = w.tasks.filter((task) => !task.done && role.domains.includes(task.domain));
    const vacant = holder.length === 0;
    const next = related[0]?.next ?? openTasks[0]?.title ?? "Rien d’ouvert sur ce périmètre.";
    return {
      ...role,
      holder,
      vacant,
      finding: vacant ? "Poste à pourvoir." : `Tenu par ${holder}.`,
      next,
      permissions: PERMISSIONS,
      limits: LIMITS,
    };
  });
}

export function vacantBureau(seats: RoleSeat[]): RoleSeat[] {
  return seats.filter((seat) => seat.bench === "bureau" && seat.vacant);
}
