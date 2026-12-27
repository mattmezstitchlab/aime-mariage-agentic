import { t as createServerRpc } from "./createServerRpc-BYs_ScYe.mjs";
import { t as createServerFn } from "./ssr.mjs";
import { i as literal, n as array, o as object, r as custom, s as string, t as _enum } from "../_libs/zod.mjs";
import { r as dailyScan } from "./money-LzOvXvg_.mjs";
// node_modules/.nitro/vite/services/ssr/assets/access.functions-Cq3IZ79T.js
var MATRIX = {
	voir_dossier: [
		"president",
		"maries",
		"prestataire",
		"tresorier"
	],
	autoriser_suggestion: ["president", "maries"],
	repondre_mission: ["prestataire"],
	accepter_devis: ["maries", "president"],
	encaisser_demo: ["tresorier", "maries"],
	approuver_paie: ["president", "tresorier"],
	exporter: ["president", "tresorier"],
	arret_urgence: ["president"],
	accorder_acces: ["president"]
};
function decideAccess(input) {
	if (input.channel !== "demo") return {
		allowed: false,
		level: "humain",
		reason: "Aucun canal réel n’est ouvert. Les identifiants de paiement ne sont pas configurés."
	};
	if (input.actor === "maries" && input.actorWeddingId && input.actorWeddingId !== input.weddingId) return {
		allowed: false,
		level: "humain",
		reason: "Ces mariés n’ont pas accès à un autre mariage."
	};
	if (input.actor === "prestataire") {
		if (!input.mission || input.mission.providerId !== input.providerId) return {
			allowed: false,
			level: "humain",
			reason: "Ce prestataire ne voit pas la mission d’un autre."
		};
	}
	if (!MATRIX[input.action].includes(input.actor)) return {
		allowed: false,
		level: "humain",
		reason: "Cette action n’est pas dans le mandat de ce rôle."
	};
	if (input.action === "approuver_paie" && input.actor === "president" && (input.beneficiaryId === "president" || input.beneficiaryId === "p-mez")) return {
		allowed: false,
		level: "humain",
		reason: "Le président ne peut pas approuver sa propre rémunération."
	};
	if (input.action === "encaisser_demo" || input.action === "approuver_paie" || input.action === "accepter_devis" || input.action === "arret_urgence") return {
		allowed: true,
		level: "humain",
		reason: "Autorisé en démonstration. Aucun mouvement bancaire."
	};
	if (input.action === "accorder_acces") return {
		allowed: true,
		level: "humain",
		reason: "Le président peut noter un accès. Aucune invitation n’est envoyée."
	};
	return {
		allowed: true,
		level: "delegue",
		reason: "Autorisé dans le périmètre de démonstration."
	};
}
var Actor = _enum([
	"president",
	"maries",
	"prestataire",
	"tresorier"
]);
var Action = _enum([
	"voir_dossier",
	"autoriser_suggestion",
	"repondre_mission",
	"accepter_devis",
	"encaisser_demo",
	"approuver_paie",
	"exporter",
	"arret_urgence",
	"accorder_acces"
]);
var authorizeDemo_createServerFn_handler = createServerRpc({
	id: "f6ae9c650676e7aea258c7c6414e0a0fbc6887efe86184ccc086bf4bff748fd3",
	name: "authorizeDemo",
	filename: "src/lib/wedding/access.functions.ts"
}, (opts) => authorizeDemo.__executeServer(opts));
var authorizeDemo = createServerFn({ method: "POST" }).validator(object({
	channel: _enum(["demo", "live"]),
	actor: Actor,
	action: Action,
	weddingId: string().min(1).max(80),
	actorWeddingId: string().max(80).optional(),
	providerId: string().max(80).optional(),
	missionProviderId: string().max(80).optional(),
	beneficiaryId: string().max(80).optional()
})).handler(authorizeDemo_createServerFn_handler, async ({ data }) => {
	const mission = data.missionProviderId ? {
		providerId: data.missionProviderId,
		fictional: true,
		id: "check",
		role: "",
		state: "suggestion",
		why: "",
		missing: [],
		priceCents: 0,
		model: "direct",
		parts: [],
		installments: [],
		founder: false,
		history: []
	} : null;
	return decideAccess({
		channel: data.channel,
		actor: data.actor,
		action: data.action,
		weddingId: data.weddingId,
		actorWeddingId: data.actorWeddingId,
		providerId: data.providerId,
		mission,
		beneficiaryId: data.beneficiaryId
	});
});
var controlDay_createServerFn_handler = createServerRpc({
	id: "caa96007c7c69497e3de5cce901ef8d942fcce6da6256edd84e6b8045647d0b0",
	name: "controlDay",
	filename: "src/lib/wedding/access.functions.ts"
}, (opts) => controlDay.__executeServer(opts));
var controlDay = createServerFn({ method: "POST" }).validator(object({
	channel: literal("demo"),
	today: string().regex(/^\d{4}-\d{2}-\d{2}$/),
	weddings: array(custom()).max(6)
})).handler(controlDay_createServerFn_handler, async ({ data }) => {
	return {
		findings: dailyScan(data.weddings, data.today),
		sent: false,
		reason: "Contrôle calculé. Aucune relance n’a été envoyée."
	};
});
export { authorizeDemo_createServerFn_handler, controlDay_createServerFn_handler };
