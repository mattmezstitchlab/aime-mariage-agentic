import type { Mission } from "./types.ts";

export type DemoActor = "president" | "maries" | "prestataire" | "tresorier";

export type DemoAction =
  | "voir_dossier"
  | "autoriser_suggestion"
  | "repondre_mission"
  | "accepter_devis"
  | "encaisser_demo"
  | "approuver_paie"
  | "exporter"
  | "arret_urgence"
  | "accorder_acces";

export type Verdict = { allowed: boolean; level: "automatique" | "delegue" | "humain"; reason: string };

const MATRIX: Record<DemoAction, DemoActor[]> = {
  voir_dossier: ["president", "maries", "prestataire", "tresorier"],
  autoriser_suggestion: ["president", "maries"],
  repondre_mission: ["prestataire"],
  accepter_devis: ["maries", "president"],
  encaisser_demo: ["tresorier", "maries"],
  approuver_paie: ["president", "tresorier"],
  exporter: ["president", "tresorier"],
  arret_urgence: ["president"],
  accorder_acces: ["president"],
};

export function decideAccess(input: {
  channel: "demo" | "live";
  actor: DemoActor;
  action: DemoAction;
  weddingId: string;
  actorWeddingId?: string;
  providerId?: string;
  mission?: Mission | null;
  beneficiaryId?: string;
}): Verdict {
  if (input.channel !== "demo") {
    return { allowed: false, level: "humain", reason: "Aucun canal réel n’est ouvert. Les identifiants de paiement ne sont pas configurés." };
  }
  if (input.actor === "maries" && input.actorWeddingId && input.actorWeddingId !== input.weddingId) {
    return { allowed: false, level: "humain", reason: "Ces mariés n’ont pas accès à un autre mariage." };
  }
  if (input.actor === "prestataire") {
    if (!input.mission || input.mission.providerId !== input.providerId) {
      return { allowed: false, level: "humain", reason: "Ce prestataire ne voit pas la mission d’un autre." };
    }
  }
  if (!MATRIX[input.action].includes(input.actor)) {
    return { allowed: false, level: "humain", reason: "Cette action n’est pas dans le mandat de ce rôle." };
  }
  if (input.action === "approuver_paie" && input.actor === "president" && (input.beneficiaryId === "president" || input.beneficiaryId === "p-mez")) {
    return { allowed: false, level: "humain", reason: "Le président ne peut pas approuver sa propre rémunération." };
  }
  if (input.action === "encaisser_demo" || input.action === "approuver_paie" || input.action === "accepter_devis" || input.action === "arret_urgence") {
    return { allowed: true, level: "humain", reason: "Autorisé en démonstration. Aucun mouvement bancaire." };
  }
  if (input.action === "accorder_acces") return { allowed: true, level: "humain", reason: "Le président peut noter un accès. Aucune invitation n’est envoyée." };
  return { allowed: true, level: "delegue", reason: "Autorisé dans le périmètre de démonstration." };
}
