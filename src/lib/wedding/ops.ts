import { assess, euro } from "./engine.ts";
import { applyHypothesis } from "./engine.ts";
import { snapshotFinances, type FinanceSnapshot } from "./money.ts";
import { readCivilAgent } from "./civil.ts";
import { foresee, supervisionText } from "./foundation.ts";
import { auditFleet, checkMargin, scienceSays } from "./trust.ts";
import { choiceFrom, foyer, hardship } from "./inclusion.ts";
import type { Assessment, Hypothesis, Wedding } from "./types.ts";

export type AgentStatus =
  | "disponible"
  | "en_veille"
  | "mobilise"
  | "en_analyse"
  | "mission_en_cours"
  | "information_manquante"
  | "proposition_disponible"
  | "validation_attendue"
  | "mission_terminee"
  | "bloque"
  | "desactive"
  | "non_implemente";

export type Capability = "executable" | "partiel" | "externe";
export type Autonomy = "automatique" | "delegue" | "humain";
export type Pole = "coordinateur" | "direction" | "metier" | "administratif" | "civil" | "protection" | "integrite" | "inclusion";
export type FleetEvent = "creation" | "budget" | "invites" | "date" | "proposition" | "refus" | "echeance" | "imprevu" | "information" | "decision";

export type AgentSpec = {
  id: string;
  title: string;
  pole: Pole;
  coordinator: "Budget" | "Planning" | "Décisions" | "Mémoire";
  objective: string;
  missions: string[];
  data: string;
  triggers: FleetEvent[];
  rules: string;
  capability: Capability;
  dependsOn: string[];
  autonomy: Autonomy;
  success: string;
  permissions: string;
};

export type AgentView = AgentSpec & {
  status: AgentStatus;
  result: string;
  next: string;
  blockedBy: string | null;
  needsHuman: boolean;
  conflict: boolean;
};

export type FleetBrief = {
  event: FleetEvent;
  headline: string;
  agents: AgentView[];
  auto: number;
  validation: number;
  human: number;
  conflicts: number;
  resolved: number;
  blocked: number;
  errors: number;
};

type Ctx = { wedding: Wedding; report: Assessment; finance: FinanceSnapshot };
type Reading = Pick<AgentView, "status" | "result" | "next" | "blockedBy" | "needsHuman" | "conflict">;

const auto = (status: AgentStatus, result: string, next: string, extra: Partial<Reading> = {}): Reading => ({
  status,
  result,
  next,
  blockedBy: null,
  needsHuman: false,
  conflict: false,
  ...extra,
});

function open(w: Wedding, domain: string) {
  return w.tasks.filter((task) => !task.done && task.domain === domain).length;
}

const READ: Record<string, (ctx: Ctx) => Reading> = {
  budget: ({ report }) =>
    report.over
      ? auto("validation_attendue", `Le prévu dépasse l’enveloppe de ${euro(Math.abs(report.margin))}.`, "Les mariés tranchent une réduction.", { needsHuman: true, conflict: true })
      : auto("mission_terminee", `Marge ${euro(report.margin)}. Prévu ${euro(report.planned)}, engagé ${euro(report.committed)}.`, "Rien à recalculer."),
  planning: ({ report, wedding }) =>
    report.alerts.some((alert) => alert.id.startsWith("overlap"))
      ? auto("proposition_disponible", "Deux temps se chevauchent.", "Décaler un temps, sans écrire aux prestataires.", { conflict: true })
      : auto(open(wedding, "calendrier") ? "mission_en_cours" : "en_veille", `${wedding.ceremonyStart} · ${wedding.timeline.length} temps au jour J.`, "Tenir l’enchaînement."),
  decisions: ({ report }) =>
    report.openDecisions > 0
      ? auto("validation_attendue", `${report.openDecisions} décisions ouvertes.`, "Une seule liste, à trancher par les mariés.", { needsHuman: true })
      : auto("mission_terminee", "Aucune décision ouverte.", "Rester en veille."),
  memoire: ({ wedding }) =>
    auto(wedding.vision.trim() ? "mission_terminee" : "information_manquante", wedding.vision.trim() ? wedding.vision.split("\n")[0] : "La vision n’est pas écrite.", wedding.journal[0]?.reason ?? "Rien n’a encore été mémorisé."),
  direction: () => auto("disponible", "Le président supervise les exceptions. Cet agent n’a aucun mandat.", "N’agit que si une exception remonte."),
  secretariat: ({ wedding, report }) =>
    auto(report.openDecisions ? "mission_en_cours" : "en_veille", `${wedding.decisions.length} décisions au journal, ${wedding.journal.length} traces.`, "Préparer un brouillon. Ne pas convoquer."),
  tresorerie: ({ finance }) =>
    auto(
      finance.remainingToCollectCents > 0 ? "mission_en_cours" : "en_veille",
      `Reste à encaisser ${(finance.remainingToCollectCents / 100).toFixed(2)} €. Fonds prestataires ${(finance.vendorFundsCents / 100).toFixed(2)} €, hors chiffre d’affaires.`,
      "Aucun débit n’est lancé.",
    ),
  coordination: ({ report }) => auto(report.alerts.length ? "mobilise" : "disponible", `${report.alerts.length} alertes ouvertes, ${new Set(report.alerts.map((alert) => alert.domain)).size} domaines.`, "Remobiliser seulement les agents concernés."),
  planner: ({ wedding, report }) => auto(report.openTasks ? "mission_en_cours" : "mission_terminee", `${report.openTasks} tâches ouvertes sur ${wedding.tasks.length}.`, "Proposer l’ordre, sans assigner une personne."),
  invites: ({ report, wedding }) => {
    const gap = report.guests - report.listedGuests;
    if (report.guests > wedding.venueCapacity) return auto("validation_attendue", `${report.guests} invités pour une jauge de ${wedding.venueCapacity}.`, "Réduire la liste ou changer de lieu.", { conflict: true, needsHuman: true });
    if (gap > 0) return auto("mission_en_cours", `${report.listedGuests} personnes nommées sur ${report.guests}. Il manque ${gap} réponses.`, "La liste se met à jour ici. Aucun RSVP n’est envoyé.");
    return auto("mission_terminee", `${report.guests} invités, liste couverte.`, "Rester en veille.");
  },
  ceremonie: ({ wedding }) =>
    wedding.outdoor && !wedding.planB
      ? auto("information_manquante", "Cérémonie dehors sans plan B écrit.", "Noter le repli. Rien n’est réservé.", { needsHuman: true })
      : auto("mission_terminee", `${wedding.ceremonyStart}, ${wedding.outdoor ? "dehors" : "dedans"}. ${wedding.planB || "Pas de repli demandé."}`, "Tenir l’heure."),
  reception: ({ report }) => auto("mission_terminee", `${report.meals} repas. ${euro(report.perGuest)} par personne sur le poste traiteur prévu.`, "Recalculer si la jauge change."),
  traiteur: ({ wedding, report }) => {
    const vendor = wedding.vendors.find((item) => /traiteur/i.test(item.role));
    if (!vendor || vendor.status === "manquant" || vendor.status === "indisponible") return auto("proposition_disponible", `${report.meals} repas sans traiteur confirmé.`, "Suggestion seulement. Aucune commande.", { needsHuman: true });
    if (vendor.status === "option") return auto("validation_attendue", `${vendor.name} est encore en option pour ${report.meals} repas.`, "Noter le oui ou le non reçu.", { needsHuman: true });
    return auto("mission_terminee", `${vendor.name} · ${report.meals} repas · ${euro(report.catering)}.`, "Ajuster le nombre si la liste change.");
  },
  placement: ({ report }) =>
    report.seats < report.guests
      ? auto("proposition_disponible", `${report.seats} places pour ${report.guests} invités.`, `Prévoir ${report.tablesNeeded} tables de capacité courante.`, { conflict: true })
      : auto("mission_terminee", `${report.seats} places pour ${report.guests} invités.`, "Rien à ajouter."),
  decoration: ({ wedding }) => {
    const vendor = wedding.vendors.find((item) => /fleur|décor/i.test(item.role));
    if (!vendor || vendor.status === "manquant") return auto("proposition_disponible", "Aucun décor confirmé.", "La suggestion n’est pas une réservation.");
    return auto(vendor.status === "confirmé" ? "mission_terminee" : "validation_attendue", `${vendor.name} · ${vendor.status}.`, "Attendre une réponse humaine.", { needsHuman: vendor.status !== "confirmé" });
  },
  art: ({ wedding }) => auto(wedding.creations.some((item) => item.status === "retenu") ? "mission_terminee" : "en_veille", wedding.creations[0]?.title ?? "Aucune direction retenue.", "Une proposition créative attend un consentement explicite."),
  musique: ({ wedding }) => {
    const pending = wedding.music.filter((item) => /valider|à /i.test(item.status));
    return auto(pending.length ? "validation_attendue" : "en_veille", pending[0]?.title ?? `${wedding.music.length} notes musicales.`, "Ne pas engager un musicien.");
  },
  communication: ({ wedding }) => {
    const draft = wedding.messages.filter((item) => item.status !== "envoyé");
    return auto(draft.length ? "mission_en_cours" : "en_veille", draft.length ? `${draft.length} textes en brouillon. Aucun envoi.` : "Rien à écrire.", "Le texte reste local.");
  },
  logistique: ({ wedding }) => {
    const openNotes = wedding.logistics.filter((item) => /confirmer|sans réservation|pas encore/i.test(`${item.status} ${item.note}`));
    return auto(openNotes.length ? "information_manquante" : "en_veille", openNotes[0]?.title ?? "Notes logistiques tenues.", "Ne réserve aucun véhicule.");
  },
  transport: ({ wedding }) => {
    const note = wedding.logistics.find((item) => /navette|transport|gare/i.test(item.title));
    return auto(note ? "information_manquante" : "en_veille", note ? `${note.title}. ${note.note}` : "Aucun transport déclaré.", "Ne pas réserver de car.");
  },
  hebergement: ({ wedding }) => {
    const note = wedding.logistics.find((item) => /hébergement|logement|chambre/i.test(item.title));
    return auto(note ? "proposition_disponible" : "en_veille", note ? `${note.title}. ${note.note}` : "Aucun besoin de chambres saisi.", "Aucune chambre n’est tenue.");
  },
  photo: ({ wedding }) => {
    const vendor = wedding.vendors.find((item) => /photo/i.test(item.role));
    return auto(vendor?.status === "confirmé" ? "mission_terminee" : "proposition_disponible", vendor ? `${vendor.name} · ${vendor.status}.` : "Pas de photographe saisi.", "Ne pas confondre avec une réservation.");
  },
  souvenirs: ({ wedding }) => auto(wedding.souvenirs.length ? "en_veille" : "information_manquante", wedding.souvenirs[0]?.title ?? "Rien n’est noté à garder.", "Compléter seulement si les mariés le souhaitent."),
  vigilance: ({ wedding, report }) =>
    wedding.outdoor && wedding.weatherRisk === "pluie" && !wedding.planB
      ? auto("bloque", "Pluie notée, sans repli utilisable.", "Écrire le plan B avant de continuer.", { conflict: true, needsHuman: true, blockedBy: "Plan B absent" })
      : auto(report.alerts.some((alert) => alert.domain === "securite") ? "en_analyse" : "disponible", wedding.planB || "Pas d’alerte de sécurité ouverte.", "Signaler, ne pas déclarer."),
  accessibilite: ({ wedding }) =>
    auto(wedding.accessibility ? "mission_terminee" : "information_manquante", wedding.accessibility ? "Contrainte d’accès notée dans la vision." : "L’accessibilité n’est pas précisée.", "Ne pas supposer un accès."),
  imprevus: ({ report }) => {
    const clash = report.alerts.find((alert) => alert.id.startsWith("overlap") || alert.id.startsWith("vendor-"));
    return auto(clash ? "en_analyse" : "disponible", clash?.title ?? "Aucun imprévu ouvert.", clash?.next ?? "Rester en veille.", { conflict: Boolean(clash) });
  },
  engagements: ({ wedding }) => {
    const unsigned = wedding.contracts.filter((item) => item.status !== "signé");
    return auto(unsigned.length ? "validation_attendue" : "en_veille", unsigned.length ? `${unsigned.length} contrats non signés.` : "Contrats saisis déjà signés.", "Relire. Ne pas envoyer.", { needsHuman: unsigned.length > 0 });
  },
  cagnotte: ({ wedding }) => auto("en_veille", `${euro(wedding.potCollected)} indiqués sur ${euro(wedding.potGoal)}. Ce n’est pas un don.`, "Aucun reçu fiscal."),
  prestataires: ({ wedding }) => {
    const waiting = wedding.vendors.filter((item) => item.suggestion?.reply === "en attente" || item.status === "option" || item.status === "manquant");
    return auto(waiting.length ? "proposition_disponible" : "mission_terminee", waiting.length ? `${waiting.length} participations encore ouvertes.` : "Aucun poste prestataire ouvert.", "Une suggestion n’est pas une réservation.");
  },
  comptabilite: ({ finance }) =>
    auto("mission_terminee", `Résultat propre ${(finance.platformRevenueCents / 100).toFixed(2)} €. Fonds des prestataires tenus à part.`, "Export de mapping seulement. Pas une comptabilité certifiée."),
  facturation: ({ wedding }) => auto(wedding.agency?.missions.length ? "mission_en_cours" : "en_veille", `${wedding.agency?.missions.length ?? 0} missions chiffrées, aucune facture officielle.`, "Préparer les lignes. Ne pas numéroter."),
  devis: ({ wedding }) => auto(wedding.agency?.missions.some((item) => item.state === "devis_accepte" || item.state === "contractualisee") ? "validation_attendue" : "en_veille", "Les prix déclarés ne valent pas devis accepté.", "Afficher le montant avant tout accord.", { needsHuman: true }),
  echeanciers: ({ finance }) =>
    auto(finance.invoicedCents > 0 ? "mission_terminee" : "en_veille", finance.invoicedCents > 0 ? `Échéances projetées ${(finance.invoicedCents / 100).toFixed(2)} €. Un acompte de 0 % ne crée aucune ligne.` : "Pas d’échéancier engagé.", "Recalculer les lignes ouvertes seulement."),
  relances: () => auto("proposition_disponible", "Les relances se calculent. Aucun message ne part.", "Configurer un service avant tout envoi.", { blockedBy: null }),
  rapprochement: () => auto("information_manquante", "Aucun relevé bancaire. Le journal de démonstration n’est pas une banque.", "Ne pas rapprocher un compte imaginaire."),
  rh: () => auto("non_implemente", "Fiche artiste possible. Aucun dossier salarié ouvert.", "Ne pas inventer un contrat de travail.", { blockedBy: "Employeur non désigné" }),
  spectacle: () => auto("non_implemente", "Activité de spectacle non déclarée.", "Ne pas produire une déclaration.", { blockedBy: "Éligibilité non confirmée" }),
  guso: () => auto("non_implemente", "Dossier GUSO non préparé.", "Pièces et employeur éligible requis.", { blockedBy: "Service externe" }),
  paie: () => auto("bloque", "Le net et les cotisations ne sont pas calculés.", "Aucun bulletin. Le président ne s’auto-approuve pas.", { needsHuman: true, blockedBy: "Taux officiels absents" }),
  contrats: ({ wedding }) => auto(wedding.contracts.length ? "en_analyse" : "en_veille", `${wedding.contracts.length} pièces lues, aucune signature électronique.`, "Un accord humain reste nécessaire.", { needsHuman: true }),
  fiscalite: () => auto("mission_terminee", "Une prestation de mariage ne donne pas de reçu fiscal.", "Le module solidarité reste fermé."),
  assurances: () => auto("information_manquante", "Aucune attestation enregistrée.", "Ne pas inventer une police."),
  conformite: () => auto("disponible", "Les actions externes exigent un service et une délégation.", "Refuser ce qui n’est pas autorisé."),
  donnees: ({ wedding }) => auto("disponible", "Le mariage reste sur cet appareil. Le consentement génératif est séparé.", wedding.agency?.halted ? "Dossier suspendu." : "Ne rien envoyer par défaut."),
  controle: () => auto("disponible", "Contrôle actif : pas d’auto-approbation, pas de double webhook, pas de mélange des flux.", "Bloquer l’opération sensible."),
  etatcivil: ({ wedding }) => readCivilAgent("etatcivil", wedding),
  administration: ({ wedding }) => readCivilAgent("administration", wedding),
  notariat: ({ wedding }) => readCivilAgent("notariat", wedding),
  regimes: ({ wedding }) => readCivilAgent("regimes", wedding),
  patrimoine: ({ wedding }) => readCivilAgent("patrimoine", wedding),
  droits: ({ wedding }) => readCivilAgent("droits", wedding),
  protection: ({ wedding }) => readCivilAgent("protection", wedding),
  assistance: ({ wedding }) => readCivilAgent("assistance", wedding),
  mediation: ({ wedding }) => readCivilAgent("mediation", wedding),
  separation: ({ wedding }) => readCivilAgent("separation", wedding),
  succession: ({ wedding }) => readCivilAgent("succession", wedding),
  veille: ({ wedding }) => readCivilAgent("veille", wedding),
  liberte: () => auto("disponible", "Aucun lien n’est ouvert sans un geste explicite.", "Ne pas engager à la place de quelqu’un."),
  consentement: ({ wedding }) => auto(wedding.vision.trim() ? "en_veille" : "information_manquante", "Le consentement génératif est un interrupteur séparé. Le silence n’est pas un oui.", "Ne pas cocher à la place des mariés."),
  dignite: () => auto("disponible", "Aucun agent ne juge une personne, ni ses intentions.", "Décrire les documents, pas les gens."),
  transparence: () => auto("en_veille", "Un engagement se résume avant d’être accepté dans l’outil.", "Laisser vides les champs absents."),
  equite: ({ report }) => auto(report.over ? "proposition_disponible" : "en_veille", report.over ? "L’enveloppe est dépassée. Ce n’est pas un jugement." : "Pas de déséquilibre chiffré au-delà des postes saisis.", "Ne pas inventer une part."),
  confidentialite: ({ wedding }) => auto("mission_terminee", supervisionText(wedding), "Ne pas ouvrir une note privée."),
  contributions: () => auto("information_manquante", "Aucune contribution nominative n’est saisie dans le pacte.", "Nommer le travail, sans le tarifer."),
  prevention: ({ wedding }) => auto("proposition_disponible", foresee(wedding, "budget").consequences, "Présenter l’hypothèse. Ne pas la prendre pour une certitude."),
  solidarite: () => auto("disponible", "Aucune personne n’est classée vulnérable depuis la flotte.", "Ne pas notifier le conjoint."),
  autonomie: () => auto("disponible", "Terminer un lien laisse les capsules en place.", "Ce n’est pas un divorce."),
  transmission: () => auto("information_manquante", "Aucune transmission n’est rédigée. Le notaire n’est pas contacté.", "Ne pas générer de clause."),
  gouvernance: ({ wedding }) => auto("disponible", supervisionText(wedding), "Le président ne s’auto-approuve pas."),
  science: () => auto("mission_terminee", scienceSays(), "Ne rien dire de sa vie sociale."),
  sources: () => auto("disponible", "Une référence juridique sans URL n’est pas marquée vérifiée.", "Ne pas certifier sa propre phrase."),
  coherence: () => auto("information_manquante", "Aucun engagement du pacte n’est encore relié à ce mariage.", "Ne pas appeler brouillon un acte."),
  calculs: ({ wedding }) => {
    const check = checkMargin(wedding);
    return auto(check.ok ? "mission_terminee" : "bloque", check.detail, "Ne pas présenter le chiffre comme une certitude hors de sa méthode.");
  },
  contradictions: ({ report }) => auto(report.alerts.length ? "proposition_disponible" : "en_veille", report.alerts[0]?.title ?? "Aucune contradiction chiffrée.", "Une alerte n’est pas une faute."),
  capacites: () => {
    const audit = auditFleet(OPS);
    return auto("mission_terminee", `${audit.deterministic} lectures déterministes, ${audit.partial} partielles, ${audit.external} externes, ${audit.generative} génératives, sur ${audit.registered} fiches.`, "Le nombre de fiches n’est pas un nombre d’agents autonomes.");
  },
  universelle: () => auto("disponible", "Le réglage d’interface ne demande aucun diagnostic.", "Ne pas ouvrir de dossier médical."),
  adaptation: () => auto("disponible", "Deux personnes peuvent afficher le même projet différemment.", "Le réglage de l’un ne s’applique pas à l’autre."),
  caa: () => auto("disponible", choiceFrom({ silence: true }).reason, "Aucun souffle, regard ou silence ne signe."),
  comprehension: () => auto("disponible", "Une phrase peut être redite plus simplement, sur demande.", "Ne pas simplifier un droit au point d’en changer le sens."),
  expression: () => auto("information_manquante", "Aucune phrase n’est choisie tant qu’une action explicite manque.", "Ne pas interpréter un mouvement."),
  pressions: () => auto("disponible", "Une aide indépendante peut être demandée. Elle n’est pas appelée depuis ici.", "Ne pas désigner un responsable."),
  volonte: () => auto("information_manquante", "Une intention personnelle n’est pas un acte.", "Ne rien transmettre automatiquement."),
  omissions: () => auto("en_veille", foyer("aucune").missing[0], "Signaler un manque, ne pas le combler."),
  logement: () => auto("information_manquante", foyer("deces").notCalculated, "Ne pas inventer un droit au logement."),
  continuitefin: () => auto("information_manquante", "Aucun revenu de remplacement n’est saisi.", "Ne pas promettre une allocation."),
  accompagnement: () => auto("disponible", "Aucun handicap n’est diagnostiqué par la flotte.", "Orienter seulement si la personne le demande."),
  aidants: () => auto("en_veille", "Un aidant n’accède à rien sans un partage explicite.", "Ne pas prévenir le conjoint."),
  inclusionsociale: () => auto("disponible", "Participer ne demande pas de prouver une capacité.", "Pas de score."),
  precarite: () => auto("proposition_disponible", hardship().limit, "Lister des guichets, sans éligibilité."),
  orientation: () => auto("disponible", hardship().orientations.map((item) => item.name).join(", ") + ".", "Aucun guichet n’est contacté."),
};

export const OPS: AgentSpec[] = [
  spec("budget", "Budget", "coordinateur", "Budget", "Tenir les chiffres.", ["Recalculer prévu, engagé, marge"], "Dépenses", ["budget", "creation", "invites"], "Un écart se montre, il ne se corrige pas seul.", "executable", [], "automatique", "La marge est juste.", "Lire et calculer."),
  spec("planning", "Planning", "coordinateur", "Planning", "Tenir le temps.", ["Voir les collisions"], "Horaire", ["date", "imprevu", "creation"], "Deux temps trop proches deviennent une alerte.", "executable", ["ceremonie"], "automatique", "L’enchaînement est lisible.", "Proposer un décalage."),
  spec("decisions", "Décisions", "coordinateur", "Décisions", "Rassembler les arbitrages.", ["Une liste unique"], "Décisions", ["decision", "invites", "refus"], "Rien n’est tranché à la place des mariés.", "executable", ["engagements"], "humain", "Chaque oui est daté.", "Préparer, ne pas signer."),
  spec("memoire", "Mémoire", "coordinateur", "Mémoire", "Garder ce qui a été retenu.", ["Journaliser le scénario"], "Vision, journal", ["information", "decision", "creation"], "On ne mémorise qu’un scénario retenu.", "executable", [], "delegue", "L’historique reste local.", "Écrire dans ce mariage."),
  spec("direction", "Direction stratégique", "direction", "Mémoire", "Préparer les exceptions pour le président.", ["Lister ce qui exige un humain"], "Alertes bloquantes", ["creation", "imprevu"], "Aucun mandat juridique.", "executable", ["controle"], "humain", "Le président voit l’exception, pas chaque tâche.", "Lecture."),
  spec("secretariat", "Secrétariat", "direction", "Décisions", "Tenir les traces.", ["Brouillon de compte rendu"], "Journal", ["decision", "creation"], "Ne convoque personne.", "partiel", ["decisions"], "delegue", "Le brouillon existe, il n’est pas envoyé.", "Rédiger localement."),
  spec("tresorerie", "Trésorerie", "direction", "Budget", "Séparer les flux.", ["Lire les échéances"], "Centimes", ["echeance", "budget", "invites"], "Les fonds des prestataires ne sont pas un produit.", "executable", ["echeanciers", "comptabilite"], "automatique", "Les trois modèles d’argent restent distincts.", "Calculer. Ne pas virer."),
  spec("coordination", "Coordination générale", "direction", "Planning", "Distribuer sans boucle.", ["Choisir les agents concernés"], "Événement", ["creation", "invites", "date", "refus", "proposition", "budget", "echeance", "imprevu", "information", "decision"], "Un agent n’est pas rappelé deux fois pour le même événement.", "executable", [], "automatique", "Pas de mission dupliquée.", "Orchestrer."),
  spec("planner", "Wedding planner", "metier", "Planning", "Relier le projet.", ["Ordonner les tâches ouvertes"], "Tâches", ["creation", "date"], "Ne recrute pas une équipe humaine.", "executable", ["coordination"], "automatique", "Les tâches ouvertes sont visibles.", "Proposer."),
  spec("invites", "Invités et RSVP", "metier", "Mémoire", "Compter les personnes.", ["Comparer liste et jauge"], "Groupes", ["invites", "information"], "Une personne non nommée reste un écart.", "executable", [], "automatique", "L’effectif est exact.", "Lire la liste."),
  spec("ceremonie", "Cérémonie", "metier", "Planning", "Tenir le rite et le repli.", ["Lire l’heure et le plan B"], "Horaire", ["date", "imprevu"], "Dehors sans repli reste incomplet.", "executable", ["vigilance"], "automatique", "L’heure et le repli sont connus.", "Signaler."),
  spec("reception", "Réception", "metier", "Budget", "Couvrir le repas.", ["Compter les couverts"], "Jauge", ["invites"], "Le nombre de repas suit les invités.", "executable", ["traiteur"], "automatique", "Les couverts égalent la jauge retenue.", "Calculer."),
  spec("traiteur", "Traiteur", "metier", "Budget", "Chiffrer les repas.", ["Recalculer le poste"], "Postes au couvert", ["invites", "budget"], "Pas de commande automatique.", "executable", ["reception"], "automatique", "Le montant suit les couverts.", "Calculer."),
  spec("placement", "Placement", "metier", "Planning", "Vérifier les sièges.", ["Comparer places et invités"], "Tables", ["invites"], "On propose des tables, on ne place pas les noms d’office.", "executable", ["invites"], "automatique", "Chaque invité a une place, ou l’écart est dit.", "Calculer."),
  spec("decoration", "Décoration", "metier", "Planning", "Voir si le décor est tenu.", ["Lire le poste fleurs"], "Prestataires", ["proposition", "refus"], "Une suggestion n’est pas une commande.", "partiel", ["prestataires"], "delegue", "Le poste est confirmé ou assumé ouvert.", "Suggérer."),
  spec("art", "Direction artistique", "metier", "Mémoire", "Garder la direction retenue.", ["Lire les propositions"], "Créations", ["information"], "Pas d’appel génératif automatique.", "partiel", ["memoire"], "delegue", "Une direction retenue est nommée, ou aucune.", "Suggérer."),
  spec("musique", "Musique", "metier", "Planning", "Tenir les notes musicales.", ["Repérer ce qui attend un oui"], "Musique", ["proposition"], "L’offre du fondateur n’est pas prioritaire.", "partiel", ["prestataires"], "delegue", "Les morceaux à valider sont listés.", "Suggérer."),
  spec("communication", "Communication", "metier", "Décisions", "Préparer les textes.", ["Lister les brouillons"], "Messages", ["invites", "date"], "Rien n’est envoyé.", "partiel", ["secretariat"], "delegue", "Le brouillon est là, l’envoi ne l’est pas.", "Écrire localement."),
  spec("logistique", "Logistique", "metier", "Planning", "Lire les accès encore ouverts.", ["Repérer les notes incomplètes"], "Logistique", ["invites", "date"], "Pas de réservation.", "partiel", ["transport", "hebergement"], "automatique", "Chaque trou est nommé.", "Signaler."),
  spec("transport", "Transport", "metier", "Planning", "Lire les navettes.", ["Voir si un trajet est chiffré"], "Notes", ["invites"], "Aucun car n’est retenu.", "partiel", ["logistique"], "automatique", "Le besoin est dit, ou absent.", "Signaler."),
  spec("hebergement", "Hébergement", "metier", "Planning", "Lire les chambres envisagées.", ["Dire ce qui n’est pas réservé"], "Notes", ["invites"], "Une liste n’est pas une réservation.", "partiel", ["logistique"], "automatique", "Aucune chambre n’est présentée comme tenue.", "Signaler."),
  spec("photo", "Photographie", "metier", "Planning", "Lire le poste image.", ["Voir le statut"], "Prestataires", ["proposition", "refus"], "Pas de studio inventé.", "partiel", ["prestataires"], "delegue", "Le statut réel du poste est affiché.", "Suggérer."),
  spec("souvenirs", "Souvenirs", "metier", "Mémoire", "Garder ce qui est noté.", ["Lister"], "Souvenirs", ["information"], "N’invente pas d’histoire.", "executable", ["memoire"], "automatique", "La liste correspond aux notes.", "Lire."),
  spec("vigilance", "Vigilance", "metier", "Mémoire", "Chercher les incompatibilités.", ["Plan B, météo notée"], "Sécurité", ["imprevu", "invites"], "Ne déclare rien.", "executable", ["accessibilite", "imprevus"], "automatique", "Un trou de repli est visible.", "Signaler."),
  spec("accessibilite", "Accessibilité", "metier", "Mémoire", "Dire si l’accès est précisé.", ["Lire le drapeau"], "Vision", ["information", "creation"], "Ne pas supposer un accès.", "executable", ["vigilance"], "automatique", "Le oui ou le silence est explicite.", "Lire."),
  spec("imprevus", "Imprévus", "metier", "Planning", "Lire collisions et indisponibilités.", ["Reprendre les alertes ouvertes"], "Alertes", ["imprevu", "refus", "date"], "Ne crée pas un prestataire de remplacement.", "executable", ["vigilance", "prestataires"], "automatique", "L’imprévu a une suite humaine.", "Signaler."),
  spec("engagements", "Engagements", "metier", "Décisions", "Relire les pièces.", ["Compter les non-signés"], "Contrats", ["proposition", "refus", "decision"], "Ne signe pas.", "partiel", ["contrats"], "humain", "Aucun contrat n’est envoyé.", "Relire."),
  spec("cagnotte", "Cagnotte", "metier", "Budget", "Lire l’objectif saisi.", ["Comparer indiqué et objectif"], "Cagnotte", ["budget"], "Ce n’est pas un don.", "executable", ["fiscalite"], "automatique", "Le montant saisi est repris tel quel.", "Lire."),
  spec("prestataires", "Prestataires", "metier", "Planning", "Classer les participations ouvertes.", ["Compter suggestions et options"], "Prestataires", ["proposition", "refus"], "Pas de favoritisme, pas de réservation.", "executable", ["decoration", "photo", "musique", "traiteur"], "automatique", "Chaque poste a un état honnête.", "Suggérer."),
  spec("comptabilite", "Comptabilité", "administratif", "Budget", "Séparer le produit et les fonds d’autrui.", ["Lire le journal de démonstration"], "Centimes", ["echeance", "budget"], "Pas une comptabilité certifiée.", "executable", ["tresorerie"], "automatique", "Les fonds prestataires sont isolés.", "Exporter un brouillon."),
  spec("facturation", "Facturation", "administratif", "Budget", "Projeter des lignes.", ["Compter les missions"], "Missions", ["proposition", "echeance"], "Aucune facture légale.", "partiel", ["devis"], "delegue", "Les lignes sont des brouillons.", "Préparer."),
  spec("devis", "Devis", "administratif", "Budget", "Montrer le prix avant l’accord.", ["Lire l’état"], "Prix", ["proposition"], "Un prix déclaré n’est pas une acceptation.", "partiel", ["facturation"], "humain", "Le devis attend un oui humain.", "Préparer."),
  spec("echeanciers", "Échéanciers", "administratif", "Budget", "Calculer acomptes et soldes.", ["Centimes, dernière ligne ajustée"], "Échéancier", ["echeance", "date", "budget"], "0 % ne crée aucune transaction. Un contrat accepté ne change pas sans avenant.", "executable", ["devis", "tresorerie"], "automatique", "La somme des lignes égale le prix.", "Calculer."),
  spec("relances", "Relances", "administratif", "Budget", "Prévoir J-30 à J+7.", ["Calculer, ne pas envoyer"], "Échéances", ["echeance"], "Stop si payé, contesté ou arrêté.", "externe", ["echeanciers"], "delegue", "La relance est prête et non envoyée.", "Préparer seulement."),
  spec("rapprochement", "Rapprochement bancaire", "administratif", "Budget", "Attendre un vrai relevé.", ["Dire qu’il manque"], "Journal", ["echeance"], "Pas de relevé inventé.", "externe", ["comptabilite"], "automatique", "L’absence de banque est dite.", "Lire."),
  spec("rh", "Ressources humaines", "administratif", "Décisions", "Ouvrir une fiche sans taux.", ["Lister les manques"], "Fiche", ["information"], "Pas de contrat de travail inventé.", "externe", ["paie"], "humain", "La fiche reste incomplète si l’employeur manque.", "Préparer."),
  spec("spectacle", "Spectacle vivant", "administratif", "Décisions", "Vérifier si un dossier est même envisageable.", ["Lire l’éligibilité"], "Fiche", ["information"], "Aucune déclaration.", "externe", ["guso"], "humain", "Le dossier n’est pas présenté comme déposé.", "Ne pas déclarer."),
  spec("guso", "Préparation GUSO", "administratif", "Décisions", "Ne préparer qu’un employeur éligible.", ["Refuser sinon"], "Fiche", ["information"], "Non préparé tant que l’éligibilité n’est pas confirmée.", "externe", ["spectacle"], "humain", "Aucune déclaration effectuée.", "Ne pas déposer."),
  spec("paie", "Préparation de la paie", "administratif", "Budget", "Garder le brut saisi, laisser le net vide.", ["Bloquer l’auto-approbation"], "Brut", ["echeance"], "Taux officiels non embarqués.", "externe", ["rh", "controle"], "humain", "Aucun bulletin émis.", "Préparer. Ne pas payer."),
  spec("contrats", "Contrats", "administratif", "Décisions", "Garder le brouillon.", ["Compter les pièces"], "Contrats", ["proposition", "decision"], "Pas de signature électronique.", "partiel", ["engagements"], "humain", "Rien n’est envoyé ni signé.", "Relire."),
  spec("fiscalite", "Fiscalité", "administratif", "Budget", "Refuser un reçu sur une prestation.", ["Classer le flux"], "Nature", ["budget"], "Solidarité fiscale fermée.", "executable", ["cagnotte"], "automatique", "Aucun reçu n’est émis.", "Bloquer le reçu."),
  spec("assurances", "Assurances", "administratif", "Décisions", "Dire qu’il n’y a pas d’attestation.", ["Chercher une pièce"], "Pièces", ["creation", "information"], "Pas de police inventée.", "partiel", ["conformite"], "automatique", "L’absence est visible.", "Signaler."),
  spec("conformite", "Conformité", "administratif", "Décisions", "Tenir les niveaux d’autonomie.", ["Distinguer calcul, délégation, validation"], "Règles", ["creation", "decision"], "Une action externe sans service reste locale.", "executable", ["controle", "donnees"], "automatique", "Le refus est expliqué.", "Contrôler."),
  spec("donnees", "Protection des données", "administratif", "Mémoire", "Garder le dossier sur l’appareil.", ["Rappeler le consentement séparé"], "Mémoire locale", ["information"], "Pas d’envoi par défaut.", "executable", ["memoire"], "automatique", "Aucune donnée bancaire n’est stockée ici.", "Limiter."),
  spec("controle", "Contrôle interne", "administratif", "Décisions", "Empêcher les conflits d’intérêts et les doubles paiements.", ["Règles déjà testées"], "Acteur, clé", ["echeance", "decision"], "Le président ne s’auto-approuve pas.", "executable", [], "automatique", "L’opération interdite ne passe pas.", "Refuser."),
  spec("etatcivil", "État civil", "civil", "Décisions", "Préparer la liste de pièces.", ["Compter les manques"], "Dossier civil", ["information", "decision"], "Rien n’est déposé à la mairie.", "executable", ["administration"], "automatique", "La liste distingue préparé et officiel.", "Lire le dossier commun."),
  spec("administration", "Administration", "civil", "Planning", "Rappeler les formalités de mairie.", ["Bans, audition, célébration"], "Fiche F930", ["information"], "AIME ne publie pas les bans.", "partiel", ["etatcivil"], "humain", "Le rendez-vous n’est pas inventé.", "Informer."),
  spec("notariat", "Notariat", "civil", "Décisions", "Dire si un notaire est requis.", ["Lire le régime indiqué"], "Fiche F948", ["decision", "information"], "Aucun notaire n’est contacté.", "externe", ["regimes"], "humain", "Le certificat n’est pas fabriqué.", "Préparer."),
  spec("regimes", "Régimes matrimoniaux", "civil", "Décisions", "Restituer la fiche, pas un choix opposable.", ["Comparer l’indication et la source"], "Fiches F835 et F948", ["decision"], "Suspendre si la fiche est trop ancienne.", "executable", ["notariat", "patrimoine"], "humain", "La phrase vient d’une source datée.", "Informer."),
  spec("patrimoine", "Patrimoine", "civil", "Budget", "Ne pas chiffrer un inventaire absent.", ["Dire qu’il n’y a pas d’estimation"], "Notes", ["information"], "Pas d’évaluation inventée.", "executable", ["regimes"], "automatique", "Aucun montant n’est présenté comme un actif.", "Lire."),
  spec("droits", "Droits fondamentaux", "civil", "Mémoire", "Citer seulement des sources vérifiées.", ["Compter les sources utilisables"], "Bibliothèque", ["information"], "Pas de loi inventée.", "executable", ["veille"], "automatique", "Chaque phrase a une URL.", "Informer."),
  spec("protection", "Protection individuelle", "civil", "Mémoire", "Garder le privé hors de la flotte.", ["Ne pas afficher une demande individuelle"], "Espace privé", ["information"], "Ni le conjoint, ni le président, ni un agent ne lit sans partage.", "executable", ["donnees", "separation"], "automatique", "La flotte commune reste silencieuse.", "Limiter."),
  spec("assistance", "Assistance juridique", "civil", "Décisions", "Préparer, ne pas mettre en relation.", ["Dire que l’annuaire n’est pas branché"], "Dossier", ["decision"], "Aucun envoi à un avocat.", "externe", ["protection"], "humain", "Le dossier reste local.", "Préparer."),
  spec("mediation", "Médiation", "civil", "Décisions", "Ne jamais imposer une médiation.", ["La refuser en cas de contrainte, sans le publier"], "Règle", ["decision"], "Une violence n’est pas écrite dans la flotte commune.", "executable", ["protection"], "humain", "Aucune médiation n’est lancée.", "Refuser l’imposition."),
  spec("separation", "Séparation", "civil", "Mémoire", "Tenir une demande hors du journal partagé.", ["Rester muet dans la flotte"], "Espace privé", ["decision"], "Pas de notification au conjoint.", "executable", ["protection", "assistance"], "humain", "Le journal commun ne contient pas la demande.", "Isoler."),
  spec("succession", "Succession", "civil", "Décisions", "Ne pas rédiger de disposition.", ["Renvoyer vers le notaire"], "Information", ["information"], "Pas d’acte à cause de mort.", "partiel", ["notariat"], "humain", "Aucune clause n’est générée.", "Informer."),
  spec("veille", "Veille juridique", "civil", "Mémoire", "Suspendre une fiche trop ancienne.", ["Comparer la date de vérification"], "Bibliothèque", ["information"], "Dix-huit mois pour une fiche administrative.", "executable", ["droits"], "automatique", "Une source périmée bloque la conclusion.", "Contrôler."),
  spec("liberte", "Liberté", "protection", "Décisions", "Garder l’entrée dans un lien explicite.", ["Refuser un accord par défaut"], "Liens", ["decision", "creation"], "Aucun mandat pour engager quelqu’un.", "executable", ["consentement"], "humain", "Le lien n’existe qu’après un geste.", "Ne pas engager."),
  spec("consentement", "Consentement", "protection", "Décisions", "Séparer le silence et l’accord.", ["Lire l’interrupteur génératif"], "Consentement", ["decision"], "Le consentement du mariage se lit à la mairie, pas ici.", "executable", ["conformite"], "humain", "Rien n’est coché seul.", "Demander."),
  spec("dignite", "Dignité", "protection", "Mémoire", "Ne pas juger les personnes.", ["Interdire un score moral"], "Aucun profil moral", ["information"], "Un agent ne connaît pas les intentions cachées.", "executable", [], "automatique", "Aucun score de moralité n’est produit.", "Décrire."),
  spec("transparence", "Transparence", "protection", "Décisions", "Résumer avant d’accepter.", ["Lister les champs vides"], "Documents", ["decision"], "La transparence n’oblige pas à publier le privé.", "executable", ["confidentialite"], "automatique", "Le résumé existe, ou les manques sont dits.", "Montrer."),
  spec("equite", "Équité", "protection", "Budget", "Ne comparer que des montants saisis.", ["Lire l’enveloppe"], "Budget", ["budget"], "Pas de part inventée.", "executable", ["budget"], "automatique", "L’écart dit d’où vient le chiffre.", "Calculer."),
  spec("confidentialite", "Confidentialité", "protection", "Mémoire", "Tenir le privé hors de la supervision.", ["Vérifier qu’aucune note ne sort"], "Espaces", ["information"], "Le président n’a pas d’accès automatique.", "executable", ["donnees", "protection"], "automatique", "La supervision reste agrégée.", "Limiter."),
  spec("contributions", "Contributions", "protection", "Budget", "Nommer un travail sans le noter moralement.", ["Attendre une saisie"], "Contributions", ["information"], "Pas de tarif inventé.", "partiel", ["equite"], "delegue", "Une ligne vide reste vide.", "Noter."),
  spec("prevention", "Prévention des conflits", "protection", "Planning", "Montrer une hypothèse chiffrée.", ["Reprendre le moteur de prévention"], "Mariage", ["budget", "imprevu"], "Jamais une certitude. Jamais une médiation imposée.", "executable", ["vigilance", "budget"], "automatique", "Les manques sont listés.", "Simuler."),
  spec("solidarite", "Solidarité", "protection", "Mémoire", "Ne pas classer une personne.", ["Rester silencieux sur la flotte"], "Espaces privés", ["information"], "Pas d’alerte au conjoint.", "executable", ["protection"], "humain", "Aucune étiquette n’est posée.", "Protéger le silence."),
  spec("autonomie", "Autonomie", "protection", "Décisions", "Permettre de quitter un lien sans effacer les personnes.", ["Terminer le lien, garder les capsules"], "Liens", ["decision"], "Ce n’est pas un acte de rupture.", "executable", ["separation"], "humain", "Les identités restent après la fin du lien.", "Terminer le lien seulement."),
  spec("transmission", "Transmission", "protection", "Mémoire", "Ne pas rédiger de transmission.", ["Dire que le notaire manque"], "Rendez-vous", ["information"], "Pas de testament généré.", "partiel", ["succession"], "humain", "Le document reste une préparation.", "Renvoyer."),
  spec("gouvernance", "Gouvernance", "protection", "Décisions", "Superviser sans lire le privé.", ["Compter, ne pas ouvrir"], "Indicateurs", ["decision"], "Le fondateur n’a pas de passe-droit.", "executable", ["controle", "confidentialite"], "humain", "Les notes privées sont absentes du tableau.", "Agréger."),
  spec("science", "Vérification scientifique", "integrite", "Mémoire", "Répéter seulement ce que la source dit.", ["Citer l’article de 1987"], "Résumé publié", ["information"], "Ne pas décrire la vie de la personne postulée.", "executable", ["veille"], "automatique", "Le récit reste un récit.", "Citer."),
  spec("sources", "Vérification des sources", "integrite", "Mémoire", "Refuser le statut vérifié sans preuve.", ["Exiger une source et une date"], "Registre", ["information"], "Un agent ne certifie pas sa propre phrase.", "executable", ["veille", "science"], "automatique", "Sans URL, la qualification redescend.", "Qualifier."),
  spec("coherence", "Cohérence contractuelle", "integrite", "Décisions", "Ne pas confondre brouillon et acte.", ["Constater l’absence d’engagement relié"], "Documents", ["decision"], "Aucun statut officiel simulé.", "executable", ["transparence"], "humain", "Le document reste local.", "Comparer."),
  spec("calculs", "Contrôle des calculs", "integrite", "Budget", "Vérifier que la marge égale l’enveloppe moins les postes.", ["Recalculer"], "Budget saisi", ["budget"], "Le contrôle ne certifie pas le budget réel.", "executable", ["budget", "controle"], "automatique", "L’égalité est dite, ou l’écart bloque.", "Recalculer."),
  spec("contradictions", "Contradictions", "integrite", "Planning", "Montrer une alerte déjà calculée.", ["Lire les alertes"], "Moteur", ["imprevu"], "Une alerte n’est pas une faute.", "executable", ["vigilance"], "automatique", "Rien n’est inventé s’il n’y a pas d’alerte.", "Signaler."),
  spec("capacites", "Capacités", "integrite", "Décisions", "Compter les lectures réellement branchées.", ["Auditer le registre"], "Registre", ["information"], "Le nombre de fiches n’est pas une autonomie.", "executable", ["coordination"], "automatique", "Le génératif automatique reste à zéro.", "Compter."),
  spec("universelle", "Accessibilité universelle", "inclusion", "Mémoire", "Régler l’interface sans diagnostic.", ["Lire seulement les préférences d’affichage"], "Réglages locaux", ["information"], "Pas de dossier médical.", "executable", ["accessibilite"], "automatique", "Le réglage reste sur l’appareil.", "Adapter."),
  spec("adaptation", "Adaptation des interfaces", "inclusion", "Mémoire", "Laisser deux présentations du même projet.", ["Séparer les profils"], "Profils d’affichage", ["information"], "Le profil de l’un n’est pas montré à l’autre.", "executable", ["universelle"], "automatique", "Même information autorisée, autre présentation.", "Présenter."),
  spec("caa", "Communication alternative", "inclusion", "Décisions", "N’accepter qu’une phrase explicitement choisie.", ["Ignorer le silence"], "Phrases", ["decision"], "Un regard simulé ne signe pas.", "executable", ["consentement"], "humain", "La phrase n’est pas un acte.", "Attendre le geste."),
  spec("comprehension", "Compréhension simplifiée", "inclusion", "Mémoire", "Redire sur demande, sans changer le droit.", ["Garder la source à côté"], "Textes", ["information"], "La simplification n’est pas une nouvelle règle.", "executable", ["droits"], "delegue", "La source reste visible.", "Redire."),
  spec("expression", "Expression individuelle", "inclusion", "Décisions", "Attendre une action explicite.", ["Ne rien déduire"], "Phrases", ["decision"], "Pas d’interprétation d’un mouvement.", "executable", ["caa"], "humain", "Sans geste, il n’y a pas de phrase.", "Attendre."),
  spec("pressions", "Pressions", "inclusion", "Décisions", "Laisser demander une aide indépendante.", ["Ne contacter personne"], "Demande", ["decision"], "Ne désigner aucun responsable.", "executable", ["protection"], "humain", "La demande n’est pas envoyée.", "Noter la demande seulement."),
  spec("volonte", "Continuité de la volonté", "protection", "Mémoire", "Distinguer intention et acte.", ["Refuser la transmission automatique"], "Souhaits", ["information"], "Aucun effet après un décès.", "executable", ["transmission"], "humain", "Le souhait reste préparatoire.", "Distinguer."),
  spec("omissions", "Omissions", "inclusion", "Planning", "Montrer une information absente.", ["Lister les manques du scénario fictif"], "Scénario", ["information"], "Ne pas inventer le manque.", "executable", ["vigilance"], "automatique", "Le manque est nommé, pas comblé.", "Lister."),
  spec("logement", "Protection du logement", "inclusion", "Budget", "Refuser un droit au logement inventé.", ["Relire le scénario du gîte"], "Scénario fictif", ["budget"], "Aucune part n’est calculée.", "executable", ["patrimoine"], "humain", "Le notaire reste nécessaire.", "Ne pas chiffrer."),
  spec("continuitefin", "Continuité financière", "inclusion", "Budget", "Ne pas inventer un revenu de remplacement.", ["Constater l’absence de donnée"], "Revenus", ["budget"], "Aucune allocation promise.", "partiel", ["budget"], "humain", "Sans chiffre saisi, pas de calcul.", "Dire le manque."),
  spec("accompagnement", "Accompagnement", "inclusion", "Mémoire", "Ne pas diagnostiquer.", ["Rester descriptif"], "Aucun dossier médical", ["information"], "L’orientation se fait seulement sur demande.", "executable", ["assistance"], "humain", "Aucun handicap n’est inscrit.", "Ne pas étiqueter."),
  spec("aidants", "Aidants", "inclusion", "Mémoire", "Un aidant n’hérite pas d’un accès.", ["Exiger un partage"], "Permissions", ["information"], "Pas de notification au conjoint.", "executable", ["confidentialite"], "humain", "Le partage est explicite ou inexistant.", "Fermer."),
  spec("inclusionsociale", "Inclusion sociale", "inclusion", "Mémoire", "Pas de preuve de capacité exigée.", ["Refuser tout score"], "Participation", ["information"], "Pas de score d’amour ni de légitimité.", "executable", ["dignite"], "automatique", "Participer reste un choix.", "Accueillir."),
  spec("precarite", "Précarité", "inclusion", "Budget", "Simuler sans promettre une aide.", ["Lister les guichets"], "Orientations", ["imprevu"], "Aucune éligibilité.", "executable", ["solidarite"], "humain", "Le 115 n’est pas composé.", "Orienter."),
  spec("orientation", "Orientation vers les droits", "inclusion", "Mémoire", "Nommer des guichets publics.", ["Ne pas les appeler"], "Annuaires", ["information"], "Aucun dossier n’est transmis.", "executable", ["droits"], "humain", "Le lien est une adresse, pas une démarche faite.", "Indiquer."),
];

function spec(
  id: string,
  title: string,
  pole: Pole,
  coordinator: AgentSpec["coordinator"],
  objective: string,
  missions: string[],
  data: string,
  triggers: FleetEvent[],
  rules: string,
  capability: Capability,
  dependsOn: string[],
  autonomy: Autonomy,
  success: string,
  permissions: string,
): AgentSpec {
  return { id, title, pole, coordinator, objective, missions, data, triggers, rules, capability, dependsOn, autonomy, success, permissions };
}

const BY_ID = new Map(OPS.map((agent) => [agent.id, agent]));

export function contextOf(wedding: Wedding): Ctx {
  return { wedding, report: assess(wedding), finance: snapshotFinances(wedding) };
}

export function readAgent(id: string, ctx: Ctx): AgentView {
  const agent = BY_ID.get(id);
  if (!agent) throw new Error(`Agent inconnu : ${id}`);
  const read = READ[id];
  if (!read) throw new Error(`Agent sans logique : ${id}`);
  return { ...agent, ...read(ctx) };
}

export function survey(wedding: Wedding): AgentView[] {
  const ctx = contextOf(wedding);
  return OPS.map((agent) => readAgent(agent.id, ctx));
}

const TRIGGER: Record<FleetEvent, string[]> = {
  creation: ["coordination", "planner", "direction", "invites", "budget", "memoire", "conformite"],
  budget: ["budget", "tresorerie", "traiteur", "cagnotte", "echeanciers", "comptabilite"],
  invites: ["invites", "placement", "traiteur", "reception", "budget", "logistique", "transport", "hebergement", "communication", "contrats", "tresorerie", "vigilance", "decisions", "memoire"],
  date: ["planning", "ceremonie", "logistique", "communication", "echeanciers", "imprevus"],
  proposition: ["prestataires", "decoration", "photo", "musique", "devis", "facturation", "engagements"],
  refus: ["prestataires", "imprevus", "decisions", "traiteur", "decoration", "photo"],
  echeance: ["echeanciers", "tresorerie", "relances", "comptabilite", "controle", "paie"],
  imprevu: ["vigilance", "ceremonie", "imprevus", "planning", "direction"],
  information: ["memoire", "accessibilite", "art", "souvenirs", "donnees", "assurances", "etatcivil", "regimes", "droits", "veille"],
  decision: ["decisions", "secretariat", "engagements", "contrats", "memoire", "conformite"],
};

export function agentsFor(event: FleetEvent): string[] {
  const seen = new Set<string>();
  const ordered: string[] = [];
  for (const id of TRIGGER[event]) {
    if (seen.has(id) || !BY_ID.has(id)) continue;
    seen.add(id);
    ordered.push(id);
  }
  return ordered;
}

function tally(agents: AgentView[]) {
  return {
    auto: agents.filter((agent) => agent.autonomy === "automatique" && agent.capability === "executable" && !agent.needsHuman && agent.status !== "bloque" && agent.status !== "non_implemente").length,
    validation: agents.filter((agent) => agent.status === "validation_attendue" || agent.needsHuman).length,
    human: agents.filter((agent) => agent.needsHuman).length,
    conflicts: agents.filter((agent) => agent.conflict).length,
    resolved: agents.filter((agent) => agent.conflict && agent.status !== "bloque" && agent.status !== "non_implemente").length,
    blocked: agents.filter((agent) => agent.status === "bloque" || agent.status === "non_implemente" || agent.capability === "externe").length,
    errors: 0,
  };
}

export function cooperate(before: Wedding, after: Wedding, event: FleetEvent): FleetBrief {
  const next = contextOf(after);
  const prev = contextOf(before);
  const agents = agentsFor(event).map((id) => {
    const now = readAgent(id, next);
    const was = readAgent(id, prev);
    return now.result === was.result ? now : { ...now, status: now.status === "mission_terminee" || now.status === "en_veille" || now.status === "disponible" ? "mobilise" : now.status };
  });
  const meals = `${prev.report.meals} → ${next.report.meals} repas`;
  const seats = `${prev.report.seats} → ${next.report.seats} places`;
  const margin = `${euro(prev.report.margin)} → ${euro(next.report.margin)}`;
  const headline =
    event === "invites"
      ? `La flotte a relu le projet. Invités ${prev.report.guests} → ${next.report.guests}. Placement ${seats}. Traiteur ${meals}, ${euro(prev.report.catering)} → ${euro(next.report.catering)}. Marge ${margin}. Les textes restent en brouillon. Aucune réservation, aucun paiement.`
      : `${agents.length} agents concernés. ${agents.map((agent) => `${agent.title} : ${agent.result}`).slice(0, 4).join(" ")}`;
  return { event, headline, agents, ...tally(agents) };
}

export type Rehearsal = {
  steps: number;
  auto: number;
  validation: number;
  human: number;
  conflicts: number;
  resolved: number;
  blocked: number;
  errors: number;
  milliseconds: number;
  finalGuests: number;
};

const SCRIPT: { event: FleetEvent; hypothesis?: Hypothesis }[] = [
  { event: "creation" },
  { event: "invites", hypothesis: { type: "guests", value: 0 } },
  { event: "budget", hypothesis: { type: "budget", delta: -3000 } },
  { event: "date", hypothesis: { type: "delay", minutes: 30 } },
  { event: "proposition" },
  { event: "refus", hypothesis: { type: "vendor", vendorId: "v2" } },
  { event: "echeance" },
  { event: "imprevu", hypothesis: { type: "weather" } },
  { event: "information" },
  { event: "decision" },
  { event: "invites", hypothesis: { type: "guests", value: 0 } },
  { event: "budget", hypothesis: { type: "budget", delta: 1000 } },
];

export function rehearse(source: Wedding): Rehearsal {
  const started = performance.now();
  let current = source;
  const totals = { auto: 0, validation: 0, human: 0, conflicts: 0, resolved: 0, blocked: 0, errors: 0 };
  for (const step of SCRIPT) {
    try {
      const hypothesis = step.hypothesis?.type === "guests" ? { type: "guests" as const, value: current.guestsTarget + 20 } : step.hypothesis;
      const next = hypothesis ? applyHypothesis(current, hypothesis) : current;
      const brief = cooperate(current, next, step.event);
      totals.auto += brief.auto;
      totals.validation += brief.validation;
      totals.human += brief.human;
      totals.conflicts += brief.conflicts;
      totals.resolved += brief.resolved;
      totals.blocked += brief.blocked;
      totals.errors += brief.errors;
      current = next;
    } catch {
      totals.errors += 1;
    }
  }
  return { steps: SCRIPT.length, ...totals, milliseconds: performance.now() - started, finalGuests: current.guestsTarget };
}

export function rehearseMany(count: number, seed: Wedding): { rehearsals: Rehearsal[]; milliseconds: number } {
  const started = performance.now();
  const rehearsals: Rehearsal[] = [];
  for (let index = 0; index < count; index += 1) {
    const copy = structuredClone(seed);
    copy.id = `${seed.id}-${index}`;
    copy.guestsTarget = 40 + (index % 70);
    rehearsals.push(rehearse(copy));
  }
  return { rehearsals, milliseconds: performance.now() - started };
}
