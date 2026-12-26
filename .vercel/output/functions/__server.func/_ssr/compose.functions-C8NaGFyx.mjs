import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
import { o as deterministicCreation } from "./engine-BQQOo7AD.mjs";
import { a as string, i as object, n as literal, t as array } from "../_libs/zod.mjs";
// node_modules/.nitro/vite/services/ssr/assets/compose.functions-C8NaGFyx.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var Input = object({
	consent: literal(true),
	kind: string().trim().min(1).max(40),
	brief: string().trim().min(1).max(1600),
	context: string().max(1600)
});
var ProposalShape = object({
	title: string().min(1).max(160),
	body: string().min(1).max(1200),
	palette: string().min(1).max(180),
	constraints: array(string().max(240)).max(6)
});
function localProposal(kind, brief, context) {
	return deterministicCreation(kind, brief, {
		title: "Mariage",
		vision: context,
		accessibility: /access|pmr|fauteuil/i.test(context),
		outdoor: /ext[eé]rieur/i.test(context),
		planB: "",
		weatherRisk: "aucun",
		budgetEnvelope: 1,
		expenses: [],
		guestsTarget: 1,
		tableSize: 8,
		dateISO: "2027-01-01",
		dateLabel: "",
		place: "",
		venueCapacity: 1,
		ceremonyStart: "16:00",
		curfew: "01:00",
		potGoal: 0,
		potCollected: 0,
		tasks: [],
		decisions: [],
		parties: [],
		tables: [],
		vendors: [],
		contracts: [],
		logistics: [],
		music: [],
		messages: [],
		souvenirs: [],
		timeline: [],
		creations: [],
		journal: [],
		calcLog: [],
		lastEffect: null,
		id: "local"
	});
}
var composeCreation_createServerFn_handler = createServerRpc({
	id: "56247c8b809d8d0368924e2327101b7fa2a3e24959f05d36ed289beb90a0110d",
	name: "composeCreation",
	filename: "src/lib/wedding/compose.functions.ts"
}, (opts) => composeCreation.__executeServer(opts));
var composeCreation = createServerFn({ method: "POST" }).validator((input) => Input.parse(input)).handler(composeCreation_createServerFn_handler, async ({ data }) => {
	const proposal = localProposal(data.kind, data.brief, data.context);
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return {
		ok: false,
		source: "unavailable",
		proposal,
		message: "Le service génératif est indisponible. La proposition locale reste utilisable."
	};
	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), 2e4);
	try {
		const response = await fetch("https://api.x.ai/v1/chat/completions", {
			method: "POST",
			redirect: "error",
			signal: controller.signal,
			headers: {
				"content-type": "application/json",
				authorization: `Bearer ${apiKey}`
			},
			body: JSON.stringify({
				model: "grok-4.5",
				max_tokens: 500,
				temperature: .4,
				response_format: { type: "json_object" },
				messages: [{
					role: "system",
					content: "Tu aides des mariés en français, avec sobriété. Tu ne réserves, ne paies et ne contactes personne. Réponds uniquement en JSON : {title, body, palette, constraints: string[]}. Reste concret et court. Si le contexte signale un dépassement, dis-le dans constraints."
				}, {
					role: "user",
					content: JSON.stringify({
						kind: data.kind,
						brief: data.brief,
						context: data.context
					})
				}]
			})
		});
		if (!response.ok) return {
			ok: false,
			source: "unavailable",
			proposal,
			message: "L’analyse n’a pas abouti. Vos données n’ont pas été modifiées."
		};
		const raw = await response.text();
		if (raw.length > 2e4) return {
			ok: false,
			source: "invalid",
			proposal,
			message: "Réponse trop longue, ignorée. Proposition locale conservée."
		};
		const content = JSON.parse(raw).choices?.[0]?.message?.content;
		const parsed = ProposalShape.safeParse(typeof content === "string" ? JSON.parse(content) : content);
		if (!parsed.success) return {
			ok: false,
			source: "invalid",
			proposal,
			message: "Réponse non conforme. Proposition locale conservée."
		};
		return {
			ok: true,
			source: "model",
			proposal: {
				kind: data.kind,
				...parsed.data
			},
			message: "Proposition rédigée. Rien n’est appliqué tant que vous ne la retenez pas."
		};
	} catch {
		return {
			ok: false,
			source: "unavailable",
			proposal,
			message: "Le service génératif n’a pas répondu. Proposition locale conservée."
		};
	} finally {
		clearTimeout(timeout);
	}
});
export { composeCreation_createServerFn_handler };
