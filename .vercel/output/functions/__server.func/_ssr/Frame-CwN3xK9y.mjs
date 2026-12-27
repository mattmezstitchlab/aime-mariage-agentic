import { r as __toESM } from "../_runtime.mjs";
import { f as require_jsx_runtime, p as require_react, u as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as Check, c as Play, d as Music, f as MapPin, g as ChevronRight, h as FileText, i as Truck, l as PiggyBank, m as LayoutGrid, n as Wallet, o as Store, p as Mail, r as Users, s as Shield, t as X, u as Pause, v as Camera, y as CalendarDays } from "../_libs/lucide-react.mjs";
import { i as literal, n as array, o as object, r as custom, s as string, t as _enum } from "../_libs/zod.mjs";
import { t as create } from "../_libs/zustand.mjs";
import { a as snapshotFinances, i as pennylaneCsv, n as buildSchedule, t as applyWebhook } from "./money-LzOvXvg_.mjs";
import { _ as weddingFromScenario, a as assess, c as genesis, d as parseIntent, f as parseLibrary, g as simulate, h as serializeLibrary, i as applyHypothesis, l as mayInvokeModel, m as replyToVendor, n as DOMAIN_IDS, o as deterministicCreation, p as participationOf, r as DOMAIN_LABEL, s as euro, t as CREATIVE_KINDS, u as minuteOf, v as withMemory } from "./engine-Csse18yQ.mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
// node_modules/.nitro/vite/services/ssr/assets/Frame-CwN3xK9y.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Profils de démonstration. Aucun n’est un professionnel réel contacté. */
var CATALOG = [
	{
		id: "p-saisons",
		name: "Atelier des saisons",
		role: "Traiteur",
		city: "Aix-en-Provence",
		skills: ["repas"],
		priceCents: 92e4,
		available: ["2027-09-19"],
		model: "direct",
		founder: false,
		fictional: true
	},
	{
		id: "p-branche",
		name: "Atelier Branche",
		role: "Fleurs",
		city: "Salon-de-Provence",
		skills: ["décor"],
		priceCents: 18e4,
		available: ["2027-09-19"],
		model: "direct",
		founder: false,
		fictional: true
	},
	{
		id: "p-lina",
		name: "Studio Lina",
		role: "Photo",
		city: "Marseille",
		skills: ["photo"],
		priceCents: 24e4,
		available: ["2027-09-19"],
		model: "direct",
		founder: false,
		fictional: true
	},
	{
		id: "p-silence",
		name: "Maison du silence",
		role: "Musique",
		city: "Arles",
		skills: ["musique"],
		priceCents: 9e4,
		available: ["2027-09-19"],
		model: "direct",
		founder: false,
		fictional: true
	},
	{
		id: "p-mez",
		name: "Matt Mez Sax",
		role: "Musique",
		city: "Arles",
		skills: ["musique"],
		priceCents: 12e4,
		available: [],
		model: "salaire",
		founder: true,
		fictional: true
	},
	{
		id: "p-lin",
		name: "Table et lin",
		role: "Décoration",
		city: "Avignon",
		skills: ["décor"],
		priceCents: 7e4,
		available: ["2027-09-19"],
		model: "direct",
		founder: false,
		fictional: true
	},
	{
		id: "p-claire",
		name: "Voiture claire",
		role: "Logistique",
		city: "Aix-en-Provence",
		skills: ["transport"],
		priceCents: 45e3,
		available: ["2027-09-19"],
		model: "direct",
		founder: false,
		fictional: true
	},
	{
		id: "p-gardien",
		name: "Gardien du jardin",
		role: "Sécurité",
		city: "Salon-de-Provence",
		skills: ["sécurité"],
		priceCents: 35e3,
		available: [],
		model: "organisateur",
		founder: false,
		fictional: true
	},
	{
		id: "p-plume",
		name: "Plume courte",
		role: "Communication",
		city: "Paris",
		skills: ["texte"],
		priceCents: 25e3,
		available: ["2027-09-19"],
		model: "direct",
		founder: false,
		fictional: true
	},
	{
		id: "p-lente",
		name: "Image lente",
		role: "Vidéo",
		city: "Marseille",
		skills: ["vidéo"],
		priceCents: 16e4,
		available: ["2027-09-19"],
		model: "direct",
		founder: false,
		fictional: true
	},
	{
		id: "p-rite",
		name: "Rite simple",
		role: "Cérémonie",
		city: "Aix-en-Provence",
		skills: ["cérémonie"],
		priceCents: 6e4,
		available: ["2027-09-19"],
		model: "direct",
		founder: false,
		fictional: true
	},
	{
		id: "p-collines",
		name: "Orchestre des collines",
		role: "Musique",
		city: "Apt",
		skills: ["musique"],
		priceCents: 15e4,
		available: ["2027-09-18"],
		model: "direct",
		founder: false,
		fictional: true
	}
];
function scoreProvider(provider, need) {
	const missing = [];
	let score = 0;
	if (provider.role === need.role || provider.skills.some((skill) => need.role.toLowerCase().includes(skill))) score += 2;
	else missing.push("Le métier déclaré ne correspond pas.");
	if (need.place.toLowerCase().includes(provider.city.toLowerCase().slice(0, 4)) || /provence/i.test(need.place)) score += 1;
	else missing.push("Localisation éloignée de celle déclarée.");
	if (provider.available.includes(need.dateISO)) score += 1;
	else missing.push("Disponibilité non déclarée pour cette date.");
	return {
		score,
		missing
	};
}
function rankProviders(need, catalog = CATALOG) {
	return catalog.map((provider) => ({
		...provider,
		...scoreProvider(provider, need)
	})).filter((provider) => provider.score >= 2).sort((a, b) => b.score - a.score || a.priceCents - b.priceCents || a.name.localeCompare(b.name, "fr"));
}
var TEMPLATES$1 = {
	none: [{
		percent: 0,
		offsetDays: -120,
		kind: "acompte"
	}],
	p30: [{
		percent: 30,
		offsetDays: -120,
		kind: "acompte"
	}, {
		percent: 70,
		offsetDays: 0,
		kind: "solde"
	}],
	p50: [{
		percent: 50,
		offsetDays: -120,
		kind: "acompte"
	}, {
		percent: 50,
		offsetDays: 0,
		kind: "solde"
	}],
	p100: [{
		percent: 100,
		offsetDays: -120,
		kind: "acompte"
	}],
	three: [
		{
			percent: 30,
			offsetDays: -120,
			kind: "acompte"
		},
		{
			percent: 30,
			offsetDays: -90,
			kind: "echeance"
		},
		{
			percent: 40,
			offsetDays: -7,
			kind: "solde"
		}
	],
	after: [{
		percent: 100,
		offsetDays: 1,
		kind: "echeance"
	}],
	arrhes30: [{
		percent: 30,
		offsetDays: -120,
		kind: "arrhes"
	}, {
		percent: 70,
		offsetDays: 0,
		kind: "solde"
	}]
};
function templateParts(name) {
	return TEMPLATES$1[name].map((part) => ({ ...part }));
}
function missionFromProvider(provider, wedding, parts, at) {
	const ranked = scoreProvider(provider, {
		role: provider.role,
		dateISO: wedding.dateISO,
		place: wedding.place
	});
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
		history: [{
			at,
			state: "suggestion",
			note: "Suggestion seulement. Aucune réservation."
		}]
	};
}
var NEXT = {
	suggestion: ["a_autoriser", "refusee"],
	a_autoriser: ["invitation_envoyee", "refusee"],
	invitation_envoyee: ["consultee", "refusee"],
	consultee: [
		"acceptee",
		"refusee",
		"contre_proposition"
	],
	contre_proposition: ["devis_accepte", "refusee"],
	acceptee: ["devis_accepte", "refusee"],
	devis_accepte: ["contractualisee", "refusee"],
	contractualisee: ["acompte_recu", "realisee"],
	acompte_recu: ["realisee"],
	realisee: ["solde_regle"],
	solde_regle: ["cloturee"],
	cloturee: [],
	refusee: []
};
function moveMission(mission, state, note, at) {
	if (!NEXT[mission.state].includes(state)) return { error: `Passage impossible de ${mission.state} vers ${state}.` };
	if (state === "invitation_envoyee") return {
		...mission,
		state,
		history: [...mission.history, {
			at,
			state,
			note: "Demande notée. Aucun message n’est parti : aucun service n’est configuré."
		}]
	};
	return {
		...mission,
		state,
		history: [...mission.history, {
			at,
			state,
			note
		}]
	};
}
function artistSheet(input) {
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
		netCents: null,
		contributionsCents: null,
		employerCostCents: null,
		expensesNote: "Frais à justifier. Aucun barème embarqué.",
		documents: [
			"Identité",
			"Statut déclaré",
			"Dates",
			"Lieu",
			"Nature"
		],
		formality: "Aucune déclaration effectuée.",
		guso,
		gusoNote: guso === "checklist" ? "Pièces à réunir. Dossier non déposé." : "GUSO non préparé : employeur ou activité non confirmés comme éligibles.",
		limit: "Taux sociaux, droits à l’intermittence et bulletins officiels ne sont pas calculés ici."
	};
}
var FOUNDERS = {
	legalName: "Matthieu Laurent Lecointre",
	artistName: "Matt Mez Sax",
	role: "Président fondateur et coordinateur général",
	pointZero: true
};
var DEMO_ID = "demo-camille-gabriel";
function demoWedding() {
	return {
		id: DEMO_ID,
		title: "Camille & Gabriel",
		dateISO: "2027-09-19",
		dateLabel: "Samedi 19 septembre 2027",
		place: "Domaine des Tilleuls · Provence",
		venueCapacity: 140,
		guestsTarget: 120,
		tableSize: 10,
		budgetEnvelope: 26e3,
		vision: "Un mariage à notre image, chaleureux et simple. Cérémonie laïque en extérieur si la météo le permet. Prévoir une solution de repli pour les personnes à mobilité réduite.",
		accessibility: true,
		outdoor: true,
		weatherRisk: "noté",
		planB: "Salle intérieure du domaine, de plain-pied.",
		ceremonyStart: "16:00",
		curfew: "01:00",
		potGoal: 4e3,
		potCollected: 1250,
		expenses: [
			{
				id: "e1",
				name: "Lieu de réception",
				planned: 6800,
				committed: 6800,
				paid: 3400,
				note: "Forfait signé · ne suit pas le nombre d’invités",
				scalesWithGuests: false,
				flexible: false
			},
			{
				id: "e2",
				name: "Traiteur & boissons",
				planned: 9200,
				committed: 4600,
				paid: 2300,
				note: "Acompte versé · 76,67 € / couvert de départ",
				scalesWithGuests: true,
				flexible: false,
				unit: 9200 / 120
			},
			{
				id: "e3",
				name: "Photo & vidéo",
				planned: 2400,
				committed: 1200,
				paid: 600,
				note: "Acompte de réservation",
				scalesWithGuests: false,
				flexible: false
			},
			{
				id: "e4",
				name: "Fleurs & décoration",
				planned: 1800,
				committed: 0,
				paid: 0,
				note: "Estimation · devis à demander",
				scalesWithGuests: false,
				flexible: true
			},
			{
				id: "e5",
				name: "Musique",
				planned: 1350,
				committed: 900,
				paid: 450,
				note: "DJ confirmé · options à préciser",
				scalesWithGuests: false,
				flexible: false
			},
			{
				id: "e6",
				name: "Tenues & beauté",
				planned: 2200,
				committed: 700,
				paid: 200,
				note: "Budget estimatif",
				scalesWithGuests: false,
				flexible: true
			}
		],
		tasks: [
			{
				id: "t1",
				title: "Valider le menu avec le traiteur",
				category: "Réception",
				due: "12 juin 2027",
				owner: "Camille",
				done: false,
				domain: "budget"
			},
			{
				id: "t2",
				title: "Choisir les tenues des témoins",
				category: "Cérémonie",
				due: "18 juin 2027",
				owner: "Gabriel",
				done: false,
				domain: "souvenirs"
			},
			{
				id: "t3",
				title: "Envoyer les faire-part",
				category: "Invités",
				due: "24 juin 2027",
				owner: "Camille & Gabriel",
				done: false,
				domain: "messages"
			},
			{
				id: "t4",
				title: "Confirmer la playlist du dîner",
				category: "Ambiance",
				due: "2 juin 2027",
				owner: "Gabriel",
				done: true,
				domain: "musique"
			}
		],
		decisions: [
			{
				id: "d1",
				title: "Cérémonie laïque dans le jardin",
				category: "Lieu",
				date: "26 mai 2027",
				status: "Validée",
				context: "Le jardin peut accueillir les invités. Le plan B intérieur reste disponible.",
				options: "Jardin · Salle intérieure · Mairie uniquement"
			},
			{
				id: "d2",
				title: "Menu végétarien pour tous les invités",
				category: "Traiteur",
				date: "Avant le 12 juin 2027",
				status: "À trancher",
				context: "Le choix change le devis et le service.",
				options: "Menu unique végétarien · Choix viande / végétarien"
			},
			{
				id: "d3",
				title: "Palette sauge & crème",
				category: "Ambiance",
				date: "18 mai 2027",
				status: "Validée",
				context: "Palette reprise sur la papeterie et les tables.",
				options: "Sauge & crème · Terracotta · Bleu nuit"
			}
		],
		parties: [
			{
				id: "p1",
				name: "Famille Camille",
				count: 28,
				confirmed: 22,
				declined: 2,
				tableId: "tb1",
				dietary: "2 sans gluten"
			},
			{
				id: "p2",
				name: "Famille Gabriel",
				count: 24,
				confirmed: 20,
				declined: 1,
				tableId: "tb2",
				dietary: ""
			},
			{
				id: "p3",
				name: "Amis communs",
				count: 32,
				confirmed: 18,
				declined: 0,
				tableId: "tb3",
				dietary: "1 végétarien strict"
			},
			{
				id: "p4",
				name: "Collègues & voisins",
				count: 12,
				confirmed: 6,
				declined: 0,
				tableId: "tb4",
				dietary: ""
			}
		],
		tables: Array.from({ length: 12 }, (_, i) => ({
			id: `tb${i + 1}`,
			name: `Table ${i + 1}`,
			seats: 10
		})),
		vendors: [
			{
				id: "v1",
				name: "Domaine des Tilleuls",
				role: "Lieu",
				status: "confirmé",
				cost: 6800,
				from: "14:00",
				until: "01:00",
				critical: true
			},
			{
				id: "v2",
				name: "Atelier des saisons",
				role: "Traiteur",
				status: "option",
				cost: 9200,
				from: "17:30",
				until: "23:30",
				critical: true,
				suggestion: {
					by: "flotte",
					pitch: "Option encore ouverte. Le planning demande un oui ou un non avant de figer le menu.",
					reply: "en attente"
				}
			},
			{
				id: "v3",
				name: "Studio Lina",
				role: "Photo",
				status: "confirmé",
				cost: 2400,
				from: "15:00",
				until: "23:00",
				critical: false
			},
			{
				id: "v4",
				name: "À choisir",
				role: "Fleurs",
				status: "manquant",
				cost: 1800,
				from: "10:00",
				until: "15:00",
				critical: false,
				suggestion: {
					by: "flotte",
					pitch: "Aucun fleuriste saisi. Nom proposé localement, à confirmer seulement après un vrai échange.",
					proposedName: "Atelier Branche",
					reply: "en attente"
				}
			},
			{
				id: "v5",
				name: "Orchestre léger",
				role: "Musique",
				status: "confirmé",
				cost: 1350,
				from: "19:00",
				until: "00:30",
				critical: false
			}
		],
		contracts: [
			{
				id: "c1",
				vendorId: "v1",
				title: "Location du domaine",
				status: "signé",
				amount: 6800,
				note: "Jauge 140. Repli intérieur inclus dans la visite, pas encore annexé."
			},
			{
				id: "c2",
				vendorId: "v2",
				title: "Traiteur",
				status: "envoyé",
				amount: 4600,
				note: "Acompte seulement. Le menu n’est pas figé."
			},
			{
				id: "c3",
				vendorId: "v3",
				title: "Reportage photo",
				status: "signé",
				amount: 1200,
				note: "Solde le jour J. Aucun envoi automatique."
			}
		],
		logistics: [{
			id: "l1",
			title: "Navette gare → domaine",
			status: "à confirmer",
			note: "Deux rotations envisagées, pas encore chiffrées.",
			domain: "logistique"
		}, {
			id: "l2",
			title: "Hébergements proches",
			status: "liste",
			note: "8 chambres retenues à titre indicatif, sans réservation groupée.",
			domain: "logistique"
		}],
		music: [{
			id: "m1",
			title: "Entrée cérémonie",
			status: "piste choisie",
			note: "Morceau instrumental, 2 minutes.",
			domain: "musique"
		}, {
			id: "m2",
			title: "Dîner",
			status: "à valider",
			note: "Volume bas jusqu’au dessert.",
			domain: "musique"
		}],
		messages: [{
			id: "msg1",
			title: "Faire-part",
			status: "brouillon",
			note: "Noms, date, lieu, une phrase. RSVP à la main.",
			domain: "messages"
		}, {
			id: "msg2",
			title: "Infos pratiques J-7",
			status: "non écrit",
			note: "Horaires, plan B, accessibilité.",
			domain: "messages"
		}],
		souvenirs: [{
			id: "s1",
			title: "Livre d’or",
			status: "prévu",
			note: "Une table, un stylo, pas de borne.",
			domain: "souvenirs"
		}],
		timeline: [
			{
				id: "b1",
				time: "15:00",
				title: "Accueil des témoins",
				track: "logistique",
				owner: "Témoins"
			},
			{
				id: "b2",
				time: "15:40",
				title: "Arrivée des invités",
				track: "logistique",
				owner: "Lieu"
			},
			{
				id: "b3",
				time: "16:00",
				title: "Cérémonie au jardin",
				track: "ceremonie",
				owner: "Camille & Gabriel"
			},
			{
				id: "b4",
				time: "16:40",
				title: "Photos de groupe",
				track: "prestataires",
				owner: "Studio Lina"
			},
			{
				id: "b5",
				time: "17:10",
				title: "Cocktail",
				track: "prestataires",
				owner: "Traiteur"
			},
			{
				id: "b6",
				time: "19:30",
				title: "Dîner",
				track: "prestataires",
				owner: "Traiteur"
			},
			{
				id: "b7",
				time: "22:00",
				title: "Ouverture du bal",
				track: "ceremonie",
				owner: "Musique"
			},
			{
				id: "b8",
				time: "23:40",
				title: "Dessert de nuit",
				track: "logistique",
				owner: "Traiteur"
			}
		],
		creations: [],
		roles: [
			{
				id: "presidence",
				holder: "Camille & Gabriel"
			},
			{
				id: "secretariat",
				holder: ""
			},
			{
				id: "tresorerie",
				holder: "Camille"
			},
			{
				id: "coordination",
				holder: "Gabriel"
			},
			{
				id: "invites",
				holder: "Camille"
			},
			{
				id: "ceremonie",
				holder: "Gabriel"
			},
			{
				id: "reception",
				holder: ""
			},
			{
				id: "tables",
				holder: ""
			},
			{
				id: "decoration",
				holder: ""
			},
			{
				id: "musique",
				holder: "Gabriel"
			},
			{
				id: "communication",
				holder: ""
			},
			{
				id: "logistique",
				holder: ""
			},
			{
				id: "souvenirs",
				holder: "Camille"
			},
			{
				id: "imprevus",
				holder: "Camille"
			},
			{
				id: "contrats",
				holder: ""
			},
			{
				id: "cagnotte",
				holder: ""
			}
		],
		journal: [],
		calcLog: [],
		lastEffect: null,
		agency: {
			halted: false,
			appliedKeys: [],
			reminded: [],
			dispute: false,
			solidarityFiscal: false,
			missions: [
				CATALOG.find((item) => item.id === "p-saisons"),
				CATALOG.find((item) => item.id === "p-silence"),
				CATALOG.find((item) => item.id === "p-mez")
			].flatMap((provider, index) => {
				if (!provider) return [];
				const built = missionFromProvider(provider, {
					id: DEMO_ID,
					dateISO: "2027-09-19",
					place: "Domaine des Tilleuls · Provence"
				}, templateParts(index === 0 ? "p30" : "p50"), "2026-12-01T00:00:00.000Z");
				if ("error" in built) return [];
				if (provider.id === "p-saisons") return [{
					...built,
					state: "consultee",
					history: [...built.history, {
						at: "2026-12-02T00:00:00.000Z",
						state: "consultee",
						note: "Ouverte au prestataire de démonstration. Rien n’a été envoyé."
					}]
				}];
				return [built];
			})
		}
	};
}
function freshLibrary() {
	const wedding = demoWedding();
	return {
		version: 2,
		activeId: wedding.id,
		consent: false,
		weddings: [wedding]
	};
}
var KEY$1 = "aime-mariage-v2";
function persist(library) {
	try {
		localStorage.setItem(KEY$1, JSON.stringify(library));
	} catch {}
}
function commit(library, set) {
	persist(library);
	set({ library });
}
var useWedding = create((set, get) => ({
	library: freshLibrary(),
	hydrated: false,
	hydrate: () => {
		if (get().hydrated) return;
		try {
			const raw = localStorage.getItem(KEY$1);
			if (!raw) {
				set({ hydrated: true });
				return;
			}
			const parsed = parseLibrary(raw);
			if (parsed.ok) {
				const demo = demoWedding();
				const weddings = parsed.library.weddings.map((item) => item.id === "demo-camille-gabriel" && !item.agency ? {
					...item,
					agency: demo.agency
				} : item);
				set({
					library: {
						...parsed.library,
						weddings,
						consent: get().library.consent && parsed.library.consent
					},
					hydrated: true
				});
			} else set({ hydrated: true });
		} catch {
			set({ hydrated: true });
		}
	},
	setActive: (id) => {
		const library = get().library;
		if (!library.weddings.some((w) => w.id === id)) return;
		commit({
			...library,
			activeId: id
		}, set);
	},
	setConsent: (consent) => commit({
		...get().library,
		consent
	}, set),
	patch: (recipe, reason) => {
		const library = get().library;
		const current = library.weddings.find((w) => w.id === library.activeId);
		if (!current) return;
		const after = withMemory(current, recipe(structuredClone(current)), reason, (/* @__PURE__ */ new Date()).toISOString());
		commit({
			...library,
			weddings: library.weddings.map((w) => w.id === current.id ? after : w)
		}, set);
	},
	patchSilent: (recipe) => {
		const library = get().library;
		const current = library.weddings.find((w) => w.id === library.activeId);
		if (!current) return;
		const after = recipe(structuredClone(current));
		commit({
			...library,
			weddings: library.weddings.map((w) => w.id === current.id ? after : w)
		}, set);
	},
	applyHypothesis: (hypothesis, reason) => {
		const library = get().library;
		const current = library.weddings.find((w) => w.id === library.activeId);
		if (!current) return;
		const after = withMemory(current, applyHypothesis(current, hypothesis), reason, (/* @__PURE__ */ new Date()).toISOString());
		commit({
			...library,
			weddings: library.weddings.map((w) => w.id === current.id ? after : w)
		}, set);
	},
	addCreation: (creation) => {
		get().patch((w) => ({
			...w,
			creations: [creation, ...w.creations]
		}), `Proposition retenue · ${creation.title}`);
	},
	createScenario: (text, id) => {
		const result = genesis(text);
		const base = demoWedding();
		const created = weddingFromScenario(base, result, id);
		created.title = "Nouvelle union";
		const library = get().library;
		commit({
			...library,
			activeId: created.id,
			weddings: [created, ...library.weddings]
		}, set);
	},
	resetDemo: () => {
		const library = get().library;
		const weddings = [demoWedding(), ...library.weddings.filter((w) => w.id !== DEMO_ID)];
		commit({
			...library,
			activeId: DEMO_ID,
			weddings
		}, set);
	},
	restore: (raw) => {
		const parsed = parseLibrary(raw);
		if (!parsed.ok) return parsed.error;
		commit({
			...parsed.library,
			consent: false
		}, set);
		return null;
	}
}));
function activeWedding(library) {
	return library.weddings.find((w) => w.id === library.activeId) ?? library.weddings[0];
}
var FICHE_MAX_DAYS = 548;
var LAW = [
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
		statement: "La fiche décrit le dossier, les bans, l’audition et la célébration. Elle ne remplace pas la mairie."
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
		statement: "Sans contrat, les époux sont d’office sous le régime de la communauté réduite aux acquêts."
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
		statement: "Le recours à un notaire est obligatoire pour un contrat. La fiche nomme la séparation de biens, la communauté d’acquêts aménagée, la communauté universelle et la participation aux acquêts."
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
		statement: "L’article 16 énonce un droit de se marier et de fonder une famille. En France, les conditions applicables se lisent dans le Code civil, pas dans une paraphrase."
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
		statement: "L’article 8 protège la vie privée et familiale. L’article 12 vise le droit de se marier selon les lois nationales."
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
		statement: "Les notes privées de cette démonstration restent sur l’appareil. Aucun traitement distant n’est branché."
	}
];
function sourceUsable(entry, today = "2026-12-27") {
	if (!entry.url.startsWith("https://")) return false;
	if (entry.sourceKind === "instrument") return true;
	const age = (Date.parse(today) - Date.parse(entry.pageVerified)) / 864e5;
	return age >= 0 && age <= FICHE_MAX_DAYS;
}
function liveSources(today = "2026-12-27") {
	return LAW.filter((entry) => sourceUsable(entry, today));
}
var BASE_PIECES = [
	{
		id: "id-a",
		label: "Pièce d’identité de A, original et copie",
		kind: "civil"
	},
	{
		id: "id-b",
		label: "Pièce d’identité de B, original et copie",
		kind: "civil"
	},
	{
		id: "dom-a",
		label: "Justificatif de domicile de A, de plus d’un mois",
		kind: "civil"
	},
	{
		id: "dom-b",
		label: "Justificatif de domicile de B, de plus d’un mois",
		kind: "civil"
	},
	{
		id: "naissance",
		label: "Acte de naissance, seulement si la mairie le demande",
		kind: "civil"
	},
	{
		id: "temoins",
		label: "Identité des témoins",
		kind: "civil"
	},
	{
		id: "notaire",
		label: "Certificat du notaire, si un contrat est signé",
		kind: "contrat_mariage"
	},
	{
		id: "prestataires",
		label: "Contrats de prestataires, distincts du mariage civil",
		kind: "prestataire"
	},
	{
		id: "personnel",
		label: "Engagements personnels notés par les mariés",
		kind: "personnel"
	}
];
function blankCivil() {
	return {
		regime: "non_indique",
		appointment: "",
		shares: [],
		a: {
			notes: [],
			consult: null
		},
		b: {
			notes: [],
			consult: null
		},
		pieces: BASE_PIECES.map((piece) => ({
			...piece,
			status: piece.id === "naissance" ? "à confirmer" : piece.id === "notaire" ? "non requis" : "manquant"
		}))
	};
}
function civilOf(wedding) {
	return wedding.civil ?? blankCivil();
}
function regimeNeedsNotary(regime) {
	return regime !== "non_indique" && regime !== "legal";
}
function withRegime(wedding, regime) {
	const civil = civilOf(wedding);
	const pieces = civil.pieces.map((piece) => piece.id === "notaire" ? {
		...piece,
		status: regimeNeedsNotary(regime) && piece.status === "non requis" ? "manquant" : regimeNeedsNotary(regime) ? piece.status : "non requis"
	} : piece);
	return {
		...wedding,
		civil: {
			...civil,
			regime,
			pieces
		}
	};
}
function withPiece(wedding, id, status) {
	const civil = civilOf(wedding);
	return {
		...wedding,
		civil: {
			...civil,
			pieces: civil.pieces.map((piece) => piece.id === id ? {
				...piece,
				status
			} : piece)
		}
	};
}
function withAppointment(wedding, appointment) {
	return {
		...wedding,
		civil: {
			...civilOf(wedding),
			appointment
		}
	};
}
function writePrivate(wedding, who, note) {
	const civil = civilOf(wedding);
	const side = civil[who];
	return {
		...wedding,
		civil: {
			...civil,
			[who]: {
				...side,
				notes: [...side.notes, note]
			}
		}
	};
}
function askConsult(wedding, who, violence) {
	const civil = civilOf(wedding);
	return {
		...wedding,
		civil: {
			...civil,
			[who]: {
				...civil[who],
				consult: {
					asked: true,
					violence
				}
			}
		}
	};
}
function grantShare(wedding, from, key) {
	const civil = civilOf(wedding);
	return {
		...wedding,
		civil: {
			...civil,
			shares: [...civil.shares, {
				id: `share-${civil.shares.length + 1}`,
				from,
				key,
				revoked: false
			}]
		}
	};
}
function revokeShare(wedding, id) {
	const civil = civilOf(wedding);
	return {
		...wedding,
		civil: {
			...civil,
			shares: civil.shares.map((share) => share.id === id ? {
				...share,
				revoked: true
			} : share)
		}
	};
}
function canSee(file, viewer, owner, key) {
	if (viewer === owner) return true;
	if (viewer === "president" || viewer === "agent") return false;
	return file.shares.some((share) => share.from === owner && share.key === key && !share.revoked);
}
function visibleCivil(file, viewer) {
	const own = viewer === "a" || viewer === "b" ? file[viewer] : null;
	const other = viewer === "a" ? "b" : viewer === "b" ? "a" : null;
	const sharedNotes = other && canSee(file, viewer, other, "notes") ? file[other].notes : [];
	return {
		pieces: file.pieces,
		regime: file.regime,
		appointment: file.appointment,
		notes: [...own?.notes ?? [], ...sharedNotes],
		consult: own?.consult ?? null,
		otherConsultVisible: false,
		mediation: own?.consult?.violence ? "refusée" : "jamais imposée"
	};
}
function exportDossier(wedding) {
	const file = civilOf(wedding);
	return [
		"DOSSIER PRÉPARATOIRE",
		"Ce texte n’est ni un acte d’état civil, ni un contrat de mariage, ni un conseil.",
		"Seule la mairie, le notaire ou l’avocat saisi peut lui donner une suite officielle.",
		`Régime indiqué dans l’outil : ${file.regime}.`,
		file.appointment ? `Rendez-vous noté : ${file.appointment}.` : "Aucun rendez-vous noté.",
		...file.pieces.map((piece) => `${piece.kind} · ${piece.label} · ${piece.status}`)
	].join("\n");
}
function regimeStatement(regime, today = "2026-12-27") {
	const legal = LAW.find((entry) => entry.id === "sp-f835");
	const contract = LAW.find((entry) => entry.id === "sp-f948");
	if (!legal || !contract || !sourceUsable(legal, today) || !sourceUsable(contract, today)) return {
		text: "Conclusion suspendue : une fiche officielle est absente ou trop ancienne.",
		suspended: true
	};
	if (regime === "non_indique") return {
		text: "Rien n’est choisi dans l’outil. Sans contrat, la fiche F835 indique la communauté réduite aux acquêts.",
		suspended: false
	};
	if (regime === "legal") return {
		text: legal.statement,
		suspended: false
	};
	return {
		text: `${{
			separation: "Séparation de biens : la fiche indique que les patrimoines restent séparés.",
			amenagee: "Communauté d’acquêts aménagée : la fiche indique une communauté dont certaines clauses sont modifiées.",
			universelle: "Communauté universelle : la fiche indique que les biens présents et à venir sont communs, avec ou sans clause d’attribution intégrale.",
			participation: "Participation aux acquêts : la fiche indique un fonctionnement proche de la séparation pendant le mariage, puis une créance au moment de la dissolution."
		}[regime]} Un notaire est obligatoire. Aucun n’est contacté.`,
		suspended: false
	};
}
function readCivilAgent(id, wedding) {
	const file = civilOf(wedding);
	const missing = file.pieces.filter((piece) => piece.status === "manquant").length;
	const statement = regimeStatement(file.regime);
	const quiet = {
		status: "disponible",
		result: "Les demandes privées ne sont pas lisibles dans la flotte commune.",
		next: "Les ouvrir seulement dans l’espace de la personne concernée.",
		blockedBy: null,
		needsHuman: false,
		conflict: false
	};
	if (id === "etatcivil") return missing ? {
		status: "information_manquante",
		result: `${missing} pièces encore manquantes. Rien n’est déposé.`,
		next: "Préparer la liste. La mairie n’est pas connectée.",
		blockedBy: null,
		needsHuman: true,
		conflict: false
	} : {
		status: "mission_terminee",
		result: "Les pièces suivies sont préparées ou non requises. Ce n’est pas un dépôt.",
		next: "Vérifier avec la mairie.",
		blockedBy: null,
		needsHuman: true,
		conflict: false
	};
	if (id === "administration") return {
		status: "en_veille",
		result: "Les bans et l’audition se font à la mairie. AIME ne les publie pas.",
		next: "Noter un rendez-vous, sans l’inventer comme obtenu.",
		blockedBy: "Mairie non connectée",
		needsHuman: true,
		conflict: false
	};
	if (id === "notariat") return regimeNeedsNotary(file.regime) ? {
		status: "validation_attendue",
		result: "Un contrat est indiqué. Le notaire est obligatoire et n’est pas contacté.",
		next: "Remettre le certificat seulement lorsqu’il existe.",
		blockedBy: "Notaire non connecté",
		needsHuman: true,
		conflict: false
	} : {
		status: "en_veille",
		result: "Pas de contrat indiqué. Aucun notaire n’est saisi.",
		next: "Rester en veille.",
		blockedBy: null,
		needsHuman: false,
		conflict: false
	};
	if (id === "regimes") return {
		status: statement.suspended ? "bloque" : "proposition_disponible",
		result: statement.text,
		next: "Aucun régime n’est opposable depuis cet outil.",
		blockedBy: statement.suspended ? "Source suspendue" : null,
		needsHuman: true,
		conflict: false
	};
	if (id === "patrimoine") return {
		status: "en_veille",
		result: "Aucun inventaire chiffré. Pas d’estimation.",
		next: "Noter des biens seulement comme préparation.",
		blockedBy: null,
		needsHuman: false,
		conflict: false
	};
	if (id === "droits") {
		const live = liveSources().length;
		return live === LAW.length ? {
			status: "mission_terminee",
			result: `${live} sources datées, encore utilisables. Information générale seulement.`,
			next: "Relire la fiche avant une conclusion.",
			blockedBy: null,
			needsHuman: false,
			conflict: false
		} : {
			status: "bloque",
			result: "Au moins une source n’est plus utilisable.",
			next: "Suspendre la conclusion concernée.",
			blockedBy: "Source à revérifier",
			needsHuman: true,
			conflict: false
		};
	}
	if (id === "protection" || id === "separation") return quiet;
	if (id === "assistance") return {
		status: "non_implemente",
		result: "La mise en relation avec un professionnel n’est pas connectée.",
		next: "Préparer un dossier, ne pas l’envoyer.",
		blockedBy: "Annuaire non connecté",
		needsHuman: true,
		conflict: false
	};
	if (id === "mediation") return {
		status: "disponible",
		result: "La médiation n’est jamais imposée. Une contrainte ou une violence la rend indisponible, sans le dire ici.",
		next: "Ne pas proposer de médiation depuis la flotte commune.",
		blockedBy: null,
		needsHuman: false,
		conflict: false
	};
	if (id === "succession") return {
		status: "information_manquante",
		result: "Aucune disposition successorale. Information générale seulement.",
		next: "Renvoyer vers le notaire. Ne pas rédiger d’acte.",
		blockedBy: null,
		needsHuman: true,
		conflict: false
	};
	if (id === "veille") return {
		status: liveSources().length === LAW.length ? "mission_terminee" : "bloque",
		result: `Vérifiées le 27 décembre 2026. ${liveSources().length} sources utilisables sur ${LAW.length}.`,
		next: "Ne pas conclure sur une fiche périmée.",
		blockedBy: null,
		needsHuman: false,
		conflict: false
	};
	return quiet;
}
var PARTNERS = [
	{
		id: "mairie",
		label: "Mairie",
		state: "non connectée"
	},
	{
		id: "notaire",
		label: "Notaire",
		state: "non connecté"
	},
	{
		id: "avocat",
		label: "Avocat",
		state: "non connecté"
	}
];
var ORIGIN = {
	science: {
		title: "Ce que l’article dit",
		citation: "Cann, R., Stoneking, M. et Wilson, A. Mitochondrial DNA and human evolution. Nature 325, 31–36 (1987).",
		url: "https://doi.org/10.1038/325031a0",
		statement: "L’article analyse l’ADN mitochondrial de 147 personnes, issues de cinq populations. Il postule qu’elles descendent d’une femme ayant vécu il y a environ 200 000 ans, probablement en Afrique. Les autres populations étudiées ont plusieurs origines, ce qui indique des colonisations répétées."
	},
	vocabulary: {
		title: "Précision de vocabulaire, pas un résultat supplémentaire de l’article",
		statement: "On appelle parfois cette femme l’ancêtre commune mitochondriale : le plus récent point de rencontre des lignées maternelles des humains vivant aujourd’hui. Cette définition ne fait pas d’elle la première femme, ni la seule femme de son temps. D’autres lignées maternelles se sont interrompues. Des travaux postérieurs ont révisé la date. AIME ne retient pas un autre chiffre que celui de l’article cité."
	},
	story: {
		title: "Récit",
		statement: "Le manifeste parle d’une origine commune comme d’une image. Cette image n’est pas une preuve, ni une morale, ni un droit."
	}
};
var PRINCIPLES = [
	p$1("liberte", "01", "Liberté d’engagement", "liberte", "ethique", "Chacun entre dans un lien parce qu’il le décide.", "Rendre le choix visible avant l’engagement.", "Aucun texte d’AIME n’oblige à s’unir.", "Ne pas présenter un modèle comme déjà accepté.", "Deux personnes ouvrent un espace commun, ou n’en ouvrent pas.", "Un bouton qui engage à la place de quelqu’un.", "Le lien se crée par une action explicite.", "Rester au brouillon tant que les deux parties n’ont pas relu.", "Principe de la charte. Pas une obligation légale créée par AIME.", null),
	p$1("consentement", "02", "Consentement libre et éclairé", "consentement", "legal", "Un engagement suppose un accord compréhensible.", "Empêcher un accord par défaut.", "Pour le mariage en France, la fiche Service-Public rappelle un consentement libre. Les articles cités sont ceux de la fiche, pas une nouvelle loi.", "Dire ce qui est encore manquant avant un oui.", "Une case déjà cochée n’est pas un consentement.", "Confondre le silence et l’accord.", "Le consentement génératif reste séparé, et révocable.", "Relire la fiche F930 avant d’en tirer une conséquence.", "Service-Public, Mariage en France, vérifiée le 28 octobre 2026.", "https://www.service-public.fr/particuliers/vosdroits/F930"),
	p$1("dignite", "03", "Respect de la dignité humaine", "dignite", "legal", "Aucune personne n’est un moyen.", "Interdire à un agent de juger la moralité de quelqu’un.", "La Déclaration universelle, article 1, énonce l’égale dignité. Le texte se lit à la source.", "Ne pas classer les personnes.", "Un agent décrit un document, pas une personne.", "Un score de moralité.", "Aucun score de ce genre n’existe.", "Orienter vers un humain si une personne est en danger.", "Nations unies, Déclaration universelle des droits de l’homme, article 1.", "https://www.un.org/fr/about-us/universal-declaration-of-human-rights"),
	p$1("transparence", "04", "Transparence des engagements", "transparence", "ethique", "Un engagement se résume avant d’être accepté.", "Montrer l’objet, la durée et la sortie.", "La transparence de la charte n’est pas une obligation de tout publier.", "Écrire le résumé dans un langage courant.", "Le comparateur dit ce qui a changé d’une version à l’autre.", "Cacher une clause de sortie.", "Le résumé précède le statut « accepté ».", "Compléter les champs vides, qui restent visibles.", "Principe de la charte.", null),
	p$1("equite", "05", "Équité des contributions", "equite", "ethique", "Une contribution se nomme. Elle ne se devine pas.", "Repérer un déséquilibre chiffré quand les montants existent.", "Pas de règle légale inventée sur le juste partage.", "Ne pas inventer la part de chacun.", "Si un seul montant est saisi, l’écart n’est pas calculé.", "Présenter une estimation comme un dû.", "Dire ce qui manque.", "Demander les deux contributions avant de comparer.", "Principe de la charte.", null),
	p$1("confidentialite", "06", "Protection des données personnelles", "confidentialite", "legal", "Le privé reste privé.", "Empêcher le conjoint, le président et les agents de lire une note non partagée.", "Règlement (UE) 2016/679. Cette démonstration ne prétend pas être un registre de traitements.", "Ne pas copier une note privée dans le journal commun.", "Une consultation préparée par A n’apparaît pas chez B.", "Un accès du président « pour supervision ».", "La supervision ne reçoit que des comptes.", "Partager, ou ne pas partager. Révoquer ensuite.", "EUR-Lex, règlement (UE) 2016/679.", "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679"),
	p$1("contributions", "07", "Reconnaissance du travail et des talents", "contributions", "ethique", "Un travail nommé reste attribué à la personne qui le fait.", "Éviter qu’une contribution disparaisse dans le lien.", "La Déclaration universelle, article 23, concerne le travail. AIME n’en fait pas un bulletin de paie.", "Noter la contribution comme un fait saisi, pas comme une valeur morale.", "« Studio Nord a apporté les visuels » reste une phrase, pas un prix.", "Attribuer le travail du fondateur par privilège.", "Aucune prime automatique.", "Laisser la ligne vide plutôt que l’inventer.", "Nations unies, Déclaration universelle, article 23.", "https://www.un.org/fr/about-us/universal-declaration-of-human-rights"),
	p$1("prevention", "08", "Prévention des conflits", "prevention", "ethique", "Un écart chiffré se montre avant la rupture.", "Calculer ce qui peut l’être, et taire le reste.", "La prévention n’est pas une médiation imposée.", "Ne jamais conseiller de rester dans un lien dangereux.", "Une baisse d’enveloppe se lit en euros, comme une hypothèse.", "Une prévision présentée comme certaine.", "Chaque scénario dit ses hypothèses et ses manques.", "Laisser la décision à un humain.", "Principe de la charte. La médiation n’est jamais imposée.", null),
	p$1("solidarite", "09", "Solidarité et protection des personnes vulnérables", "solidarite", "ethique", "La vulnérabilité se protège. Elle ne se mesure pas ici.", "Ne pas classer quelqu’un comme vulnérable sans qu’il l’ait dit, dans son espace.", "Aucun article n’est cité au-delà de ce qui est vérifié.", "Ne pas ouvrir le dossier privé pour « aider ».", "Si une contrainte est signalée, elle reste dans l’espace de la personne.", "Une alerte envoyée au conjoint.", "Aucune notification.", "Orienter seulement la personne concernée.", "Principe de la charte.", null),
	p$1("autonomie", "10", "Liberté de quitter une relation", "autonomie", "ethique", "Sortir d’un lien ne doit pas effacer les personnes.", "Garder les capsules quand le lien se termine.", "Quitter un lien dans l’outil n’est pas un divorce, ni une rupture de contrat.", "Écrire la condition de sortie avant l’entrée.", "Terminer un partenariat fictif laisse les deux noms en place.", "Supprimer l’identité de celui qui part.", "Le lien passe à « terminé ». Les capsules restent.", "Un professionnel reste nécessaire pour un acte.", "Principe de la charte.", null),
	p$1("transmission", "11", "Continuité et transmission intergénérationnelle", "transmission", "ethique", "Transmettre, c’est nommer ce qui continue. Pas rédiger un testament.", "Refuser un acte à cause de mort.", "La succession se prépare avec un notaire. AIME ne le contacte pas.", "Ne pas inventer d’héritier.", "Aucun enfant n’est supposé s’il n’est pas saisi.", "Une clause successorale générée.", "Le document reste un brouillon de rendez-vous.", "Écrire « non saisi » quand l’information manque.", "Renvoi vers le notaire. Aucun article nouveau.", null),
	p$1("gouvernance", "12", "Responsabilité collective et gouvernance humaine", "gouvernance", "ethique", "Un humain répond des accès. Les agents n’ont pas de mandat.", "Le président coordonne les accès, pas les secrets.", "Matthieu Lecointre est le fondateur nommé. Cela ne lui ouvre aucun dossier privé.", "Séparer la supervision et la confidence.", "Les indicateurs sont des nombres. Les notes n’y sont pas.", "Une délégation qui se recopie toute seule.", "Une délégation est explicite, et révocable. Le président ne s’auto-approuve pas.", "Vérifier l’acteur avant une action sensible.", "Règle déjà testée dans le contrôle interne.", null),
	p$1("volonte", "13", "Continuité de la volonté et dignité humaine", "volonte", "ethique", "Perdre la parole, l’écriture ou la mobilité ne retire pas la volonté.", "Permettre d’exprimer un choix autrement, sans le déduire.", "La Convention relative aux droits des personnes handicapées, adoptée le 13 décembre 2006, se lit à la source. Aucun article n’est appliqué ici.", "Ne pas transformer un silence en accord.", "Une phrase choisie reste une phrase. Elle n’est pas une signature.", "Prendre un regard ou un souffle pour un oui.", "L’action doit être explicite. Le dispositif expérimental est nommé comme simulation.", "Changer de mode à tout moment. Demander une aide indépendante, qui n’est pas contactée depuis ici.", "OHCHR, Convention relative aux droits des personnes handicapées.", "https://www.ohchr.org/fr/instruments-mechanisms/instruments/convention-relative-aux-droits-des-personnes-handicapees")
];
function p$1(id, n, title, agent, level, definition, aim, rights, duties, example, risks, protection, steps, source, url) {
	return {
		id,
		n,
		title,
		agent,
		level,
		definition,
		aim,
		rights,
		duties,
		example,
		risks,
		protection,
		steps,
		source,
		url
	};
}
var TEMPLATES = [
	["charte", "Charte des membres LE MONDE AIME"],
	["adhesion", "Convention d’adhésion"],
	["collaboration", "Convention de collaboration"],
	["prestation", "Contrat de prestation"],
	["partenariat", "Convention de partenariat"],
	["contribution", "Convention de contribution"],
	["confidentialite", "Engagement de confidentialité"],
	["partage", "Accord de partage des données"],
	["notaire", "Préparation d’un rendez-vous notarial"],
	["avocat", "Préparation d’une consultation juridique"]
];
function blankBond(kind, object, participants, metaphor = false) {
	return {
		id: `lien-${kind}-${participants.map((item) => item.id).join("-")}`,
		kind,
		metaphor,
		object,
		participants,
		duration: "",
		contributions: [],
		responsibilities: [],
		commitments: [],
		permissions: [],
		milestones: [],
		changeTerms: "Toute modification exige une nouvelle version, relue par les participants.",
		exitTerms: "Chacun peut demander la fin du lien. Les capsules restent.",
		dispute: "Aucun différend n’est tranché par un agent. Pas de médiation imposée.",
		documents: [],
		versions: [{
			version: 1,
			summary: "Ouverture du lien. Rien n’est signé."
		}],
		ended: false
	};
}
function endBond(bond) {
	return {
		...bond,
		ended: true,
		versions: [...bond.versions, {
			version: bond.versions.length + 1,
			summary: "Lien terminé dans l’outil. Les identités restent."
		}]
	};
}
function draftOf(template, parties) {
	const title = TEMPLATES.find((item) => item[0] === template)?.[1] ?? template;
	return {
		id: `doc-${template}`,
		template: title,
		version: 1,
		parties,
		object: "",
		obligations: "",
		duration: "",
		money: "Aucun montant.",
		exit: "La sortie se prévoit avant l’acceptation.",
		contest: "Une contestation se note. Elle ne saisit aucun tribunal.",
		status: "brouillon",
		history: [{
			version: 1,
			note: "Brouillon créé. Aucun professionnel ne l’a vu."
		}]
	};
}
function revise(doc, note) {
	const version = doc.version + 1;
	return {
		...doc,
		version,
		status: doc.status === "brouillon" ? "a_completer" : doc.status,
		history: [...doc.history, {
			version,
			note
		}]
	};
}
function acceptDraft(doc) {
	if (!doc.object.trim()) return {
		doc,
		blocked: "L’objet est vide. Le résumé ne peut pas précéder un texte absent."
	};
	return {
		doc: {
			...doc,
			status: "accepte",
			history: [...doc.history, {
				version: doc.version,
				note: "Accepté dans l’outil seulement."
			}]
		},
		blocked: null
	};
}
function officialStatus(status) {
	return {
		allowed: false,
		reason: `${status === "examine" ? "Examiné par un professionnel" : status === "signe" ? "Signé" : "En vigueur"} n’est pas disponible. Aucun notaire, avocat ou autorité n’est connecté. Une acceptation dans AIME ne les remplace pas.`
	};
}
function explainChange(doc) {
	if (doc.history.length < 2) return "Première version. Il n’y a pas encore de modification à expliquer.";
	const last = doc.history[doc.history.length - 1];
	return `De la version ${doc.history[doc.history.length - 2].version} à la version ${last.version} : ${last.note} Cela n’est ni une signature ni une entrée en vigueur.`;
}
function completeness(doc) {
	const fields = [
		["objet", doc.object],
		["parties", doc.parties.join(", ")],
		["obligations", doc.obligations],
		["durée", doc.duration],
		["sortie", doc.exit]
	];
	const missing = fields.filter(([, value]) => !value.trim()).map(([label]) => label);
	return {
		done: fields.length - missing.length,
		total: fields.length,
		missing
	};
}
function foresee(wedding, id, flags) {
	const report = assess(wedding);
	const base = {
		id,
		certain: false,
		hypotheses: ["Les chiffres déjà saisis dans ce mariage. Rien n’est projeté au-delà."],
		missing: [],
		concerned: ["Les personnes nommées dans le lien."],
		professionals: ["Aucun professionnel n’est contacté."],
		human: ["La suite appartient aux personnes concernées."]
	};
	if (id === "budget") {
		const next = assess(applyHypothesis(wedding, {
			type: "budget",
			delta: -3e3
		}));
		return {
			...base,
			title: "Dépassement ou baisse d’enveloppe",
			now: `Marge actuelle ${report.margin} €.`,
			event: "Hypothèse : l’enveloppe baisse de 3 000 €.",
			consequences: `La marge passerait à ${next.margin} €. Ce n’est pas une prévision certaine.`,
			solutions: [report.over ? "L’enveloppe est déjà dépassée." : "Aucun dépassement sur les chiffres actuels."]
		};
	}
	if (id === "prestataire") return {
		...base,
		title: "Défaillance d’un prestataire",
		now: `${wedding.vendors.length} postes suivis.`,
		event: "Un prestataire devient indisponible.",
		consequences: "Le poste redevient à pourvoir. Aucune réservation de remplacement n’est faite.",
		missing: ["Lequel, et si un acompte a réellement été versé."],
		solutions: ["Chercher une alternative. Ne pas écrire au prestataire depuis ici."]
	};
	if (id === "separation" || id === "partenariat") {
		const danger = flags?.violence === true;
		return {
			...base,
			title: id === "separation" ? "Séparation" : "Rupture d’un partenariat",
			now: "Les capsules restent distinctes.",
			event: danger ? "Une contrainte est indiquée." : "Le lien pourrait s’arrêter.",
			consequences: danger ? "Aucune conséquence n’est calculée sur la personne." : "Le lien peut être marqué terminé. Les identités restent.",
			solutions: danger ? ["Ne pas proposer de maintenir le lien.", "Ne pas proposer de médiation."] : ["Écrire la sortie. Ne pas l’imposer."],
			human: danger ? ["Seul un professionnel choisi par la personne peut être saisi. Il ne l’est pas ici."] : base.human
		};
	}
	if (id === "enfants" || id === "logement" || id === "revenus" || id === "transmission" || id === "ressource") return {
		...base,
		title: id,
		now: "Donnée non saisie.",
		event: "Scénario demandé.",
		consequences: "Rien n’est chiffré, parce que la donnée n’existe pas.",
		missing: ["La donnée de départ. AIME ne la suppose pas."],
		solutions: ["Compléter, ou laisser le scénario sans chiffre."]
	};
	return {
		...base,
		title: id,
		now: "Situation lue dans ce mariage seulement.",
		event: "Changement envisagé.",
		consequences: "Hypothèse, pas certitude.",
		solutions: ["Montrer l’écart. Ne pas décider."]
	};
}
function supervision(wedding) {
	return {
		founder: "Matthieu Lecointre",
		association: "LE MONDE AIME",
		domain: "lemondeaime.com",
		privateVisible: false,
		privateCountHidden: true,
		leaked: 0,
		piecesOpen: civilOf(wedding).pieces.filter((piece) => piece.status === "manquant").length,
		consultsVisible: 0
	};
}
function supervisionText(wedding) {
	const view = supervision(wedding);
	const civil = civilOf(wedding);
	const blob = JSON.stringify(view);
	return [...civil.a.notes, ...civil.b.notes].some((note) => blob.includes(note)) ? "fuite" : `Supervision agrégée. Pièces manquantes : ${view.piecesOpen}. Aucune note privée.`;
}
function claim(input) {
	if (input.qual === "verifie" && (!input.source || !input.verified)) return {
		...input,
		qual: "declare",
		limits: "Rétrogradé : aucune preuve identifiable. " + input.limits
	};
	return input;
}
var CLAIMS = [
	claim({
		id: "origine-1987",
		origin: "Publication",
		producer: "Cann, Stoneking, Wilson",
		source: "https://doi.org/10.1038/325031a0",
		published: "1987",
		consulted: "2026-12-27",
		verified: "2026-12-27",
		scope: "Résumé de l’article. Pas les pratiques sociales de la personne postulée.",
		qual: "verifie",
		limits: "La date a été révisée depuis. AIME ne retient pas un autre chiffre.",
		method: "Lecture du résumé publié, pas une nouvelle mesure.",
		history: ["Cité dans le manifeste, séparé du récit."]
	}),
	claim({
		id: "recit",
		origin: "Manifeste",
		producer: "LE MONDE AIME",
		source: null,
		published: null,
		consulted: "2026-12-27",
		verified: null,
		scope: "Récit fondateur.",
		qual: "vision",
		limits: "Ni preuve, ni morale, ni droit.",
		method: null,
		history: []
	}),
	claim({
		id: "pacte",
		origin: "Charte",
		producer: "Pacte AIME",
		source: null,
		published: null,
		consulted: "2026-12-27",
		verified: null,
		scope: "Principes. Le mariage civil reste celui du droit français, lu à la source.",
		qual: "principe_ethique",
		limits: "Le pacte n’est pas une garantie juridique.",
		method: null,
		history: []
	})
];
var UNION_KINDS = [
	[
		"mariage",
		"Mariage",
		"experience"
	],
	[
		"personnes",
		"Personnes",
		"en_developpement"
	],
	[
		"famille",
		"Famille",
		"en_developpement"
	],
	[
		"artistes",
		"Artistes",
		"en_developpement"
	],
	[
		"prestataires",
		"Prestataires",
		"en_developpement"
	],
	[
		"entrepreneurs",
		"Entrepreneurs",
		"en_developpement"
	],
	[
		"pme",
		"PME",
		"en_developpement"
	],
	[
		"entreprises",
		"Entreprises",
		"en_developpement"
	],
	[
		"associations",
		"Associations",
		"en_developpement"
	],
	[
		"collectivites",
		"Collectivités",
		"en_developpement"
	],
	[
		"generations",
		"Générations",
		"en_developpement"
	]
];
var COGNITION = [
	[
		"observer",
		"Observer",
		true
	],
	[
		"comprendre",
		"Comprendre",
		true
	],
	[
		"rechercher",
		"Rechercher",
		false
	],
	[
		"relier",
		"Relier",
		true
	],
	[
		"analyser",
		"Analyser",
		true
	],
	[
		"anticiper",
		"Anticiper",
		true
	],
	[
		"simuler",
		"Simuler",
		true
	],
	[
		"proposer",
		"Proposer",
		true
	],
	[
		"creer",
		"Créer",
		false
	],
	[
		"organiser",
		"Organiser",
		true
	],
	[
		"verifier",
		"Vérifier",
		true
	],
	[
		"memoriser",
		"Mémoriser",
		true
	]
];
function auditFleet(agents) {
	return {
		registered: agents.length,
		deterministic: agents.filter((agent) => agent.capability === "executable").length,
		partial: agents.filter((agent) => agent.capability === "partiel").length,
		external: agents.filter((agent) => agent.capability === "externe").length,
		generative: 0,
		human: agents.filter((agent) => agent.autonomy === "humain").length
	};
}
function explain(item) {
	return [
		`D’où : ${item.origin}.`,
		`Qui : ${item.producer}.`,
		`Comment : ${item.method ?? "Pas de calcul."}`,
		`Vérifié : ${item.verified ?? "pas vérifié"}.`,
		`Limites : ${item.limits}`,
		`À confirmer : ${item.qual === "verifie" ? "la lecture de la source, pas une certification." : "tout ce qui dépasse cette qualification."}`
	];
}
function checkMargin(wedding) {
	const report = assess(wedding);
	const ok = wedding.budgetEnvelope - report.planned === report.margin;
	return {
		ok,
		detail: ok ? `Marge ${report.margin} € = enveloppe − postes saisis. Calculé, pas estimé.` : "Écart de marge. Le chiffre ne doit pas être affiché comme sûr."
	};
}
function scienceSays() {
	return "L’article postule une femme, il y a environ 200 000 ans, probablement en Afrique. Il ne dit rien de ses relations, de son statut ni de ses pratiques.";
}
var DEFAULT_PREFS = {
	text: "1",
	icons: "1",
	contrast: false,
	spacing: false,
	readable: false,
	motion: "systeme",
	focus: false,
	simple: false,
	captions: true,
	targets: false,
	dwell: 1500
};
var PHRASES = [
	"OUI",
	"NON",
	"JE NE SAIS PAS",
	"JE SOUHAITE ATTENDRE",
	"JE NE COMPRENDS PAS",
	"EXPLIQUEZ AUTREMENT",
	"JE CHANGE D’AVIS",
	"ARRÊTER",
	"JE SOUHAITE UNE AIDE INDÉPENDANTE"
];
function choiceFrom(input) {
	if (input.silence || input.gaze || input.breath || input.assisted || !input.phrase) return {
		consent: false,
		signed: false,
		phrase: null,
		reason: "L’absence de réaction, un regard, un souffle ou un mouvement assisté n’est pas un choix."
	};
	return {
		consent: false,
		signed: false,
		phrase: input.phrase,
		reason: "Phrase choisie par une action explicite. Ce n’est ni une signature ni un consentement légal."
	};
}
var STORY_KINDS = [
	["souvenir", "Souvenir personnel"],
	["individuelle", "Déclaration individuelle"],
	["commune", "Déclaration commune"],
	["projet", "Projet partagé"],
	["envisage", "Engagement envisagé"],
	["documente", "Engagement documenté"],
	["professionnel", "Document professionnel"],
	["officiel", "Acte officiel vérifié"]
];
function storyEntry(kind, text, author) {
	return {
		id: `souvenir-${author}-${kind}`,
		kind,
		text: text.trim(),
		author,
		score: null,
		shared: kind === "commune" || kind === "projet"
	};
}
var DEVICES = [
	{
		id: "mandat",
		title: "Mandat de protection future",
		covers: "Organiser à l’avance sa propre dépendance. Il ne produit aucun effet tant qu’il n’est pas activé.",
		not: "Il ne fait perdre ni les droits ni la capacité juridique. Il n’est pas un testament.",
		source: "Service-Public, Mandat de protection future, vérifié le 26 juin 2026.",
		url: "https://www.service-public.fr/particuliers/vosdroits/F16670"
	},
	{
		id: "directives",
		title: "Directives anticipées",
		covers: "Soins de fin de vie : poursuivre, limiter, arrêter ou refuser un traitement, si la personne ne peut plus l’exprimer.",
		not: "Elles ne règlent ni le logement, ni l’argent, ni la succession.",
		source: "Service-Public, Directives anticipées, vérifié le 28 mai 2026.",
		url: "https://www.service-public.fr/particuliers/vosdroits/F32010"
	},
	{
		id: "executeur",
		title: "Exécuteur testamentaire",
		covers: "Faire respecter des volontés. Désignation dans un testament ou dans un écrit daté et signé.",
		not: "Ce n’est pas le mandataire à effet posthume.",
		source: "Service-Public, Peut-on désigner une personne pour gérer sa future succession ?, mis à jour le 17 novembre 2025.",
		url: "https://www.service-public.fr/particuliers/vosdroits/F16271"
	},
	{
		id: "posthume",
		title: "Mandataire à effet posthume",
		covers: "Administrer tout ou partie de la succession, seulement si l’intérêt d’un héritier ou du patrimoine est sérieux et légitime. Acte notarié. Acceptation du vivant.",
		not: "Sans acceptation de la succession, il se limite à des actes conservatoires.",
		source: "Même fiche F16271, 17 novembre 2025.",
		url: "https://www.service-public.fr/particuliers/vosdroits/F16271"
	},
	{
		id: "donation",
		title: "Donation d’un immeuble",
		covers: "Un don immobilier passe par un notaire et un acte authentique.",
		not: "L’effet d’une donation entre époux sur un gîte précis n’est pas calculé ici.",
		source: "Service-Public, droits de donation, vérifié le 7 novembre 2024.",
		url: "https://www.service-public.fr/particuliers/vosdroits/F10203"
	},
	{
		id: "confiance",
		title: "Personne de confiance",
		covers: "Nom distinct des dispositifs ci-dessus.",
		not: "Sa fonction n’est pas décrite ici : la fiche n’a pas été relue pour cette version.",
		source: "À confirmer avant toute explication.",
		url: null
	}
];
var SITUATIONS = [
	"union_libre",
	"pacs",
	"mariage",
	"indivision",
	"donation",
	"aucune",
	"capacite",
	"deces"
];
function foyer(situation) {
	return {
		situation,
		fiction: "Léa possède le terrain. Léa et Noam financent la rénovation d’un gîte. Noam a deux enfants d’une précédente union. Rien de ceci n’est un acte.",
		calculable: false,
		share: null,
		claim: null,
		housingRight: null,
		missing: [
			"Titre de propriété",
			"Montants et dates des apports",
			"Écrit éventuel",
			"Régime ou contrat réel",
			"Testament éventuel"
		],
		questions: [
			"Le terrain est-il au seul nom de Léa ?",
			"Les paiements de Noam sont-ils tracés, et par quel écrit ?",
			"Un notaire a-t-il reçu un acte ?",
			"Existe-t-il un testament, et où ?",
			"Les enfants de Noam sont-ils réservataires ? Cette question se pose au notaire, elle ne se tranche pas ici."
		],
		note: situation === "deces" ? "Le décès avant la fin des démarches ne crée ici aucune transmission automatique." : "Le changement de situation ne produit aucun chiffre.",
		notCalculated: "Aucune part successorale, aucune créance et aucun droit au logement ne sont chiffrés."
	};
}
var ORIENTATIONS = [
	[
		"CCAS",
		"S’adresser à la mairie. Aucune fiche précise n’est citée ici.",
		"https://www.service-public.fr/"
	],
	[
		"MDPH",
		"Maison départementale des personnes handicapées. Portail public Mon Parcours Handicap.",
		"https://www.monparcourshandicap.gouv.fr/"
	],
	[
		"CAF",
		"Caisse d’allocations familiales.",
		"https://www.caf.fr/"
	],
	[
		"ADIL",
		"Conseil sur le logement, via l’Agence nationale pour l’information sur le logement.",
		"https://www.anil.org/"
	],
	[
		"France Services",
		"Accueil de services publics de proximité.",
		"https://www.france-services.gouv.fr/"
	],
	[
		"Point-justice",
		"Information juridique de premier niveau.",
		"https://www.justice.fr/"
	],
	[
		"Hébergement d’urgence",
		"Composer le 115. Cette page n’attribue aucune place.",
		"https://www.service-public.fr/"
	]
];
function hardship() {
	return {
		promise: false,
		eligibility: null,
		orientations: ORIENTATIONS.map(([name, role, url]) => ({
			name,
			role,
			url
		})),
		limit: "Aucune aide, allocation, place d’hébergement ou éligibilité n’est promise."
	};
}
var A11Y_SOURCES = [
	{
		id: "wcag",
		title: "WCAG 2.2",
		detail: "Recommandation W3C du 12 décembre 2024. Niveau AA visé. Aucun audit de conformité n’a été fait.",
		url: "https://www.w3.org/TR/WCAG22/"
	},
	{
		id: "rgaa",
		title: "RGAA 4",
		detail: "Référentiel DINUM, publié le 16 septembre 2019, mis à jour le 18 avril 2023, 106 critères. La version 5 est en rédaction. Non contrôlé ici.",
		url: "https://accessibilite.numerique.gouv.fr/"
	},
	{
		id: "cdph",
		title: "Convention relative aux droits des personnes handicapées",
		detail: "Adoptée le 13 décembre 2006. Le texte se lit à la source. Aucun article n’est appliqué automatiquement.",
		url: "https://www.ohchr.org/fr/instruments-mechanisms/instruments/convention-relative-aux-droits-des-personnes-handicapees"
	}
];
var auto = (status, result, next, extra = {}) => ({
	status,
	result,
	next,
	blockedBy: null,
	needsHuman: false,
	conflict: false,
	...extra
});
function open(w, domain) {
	return w.tasks.filter((task) => !task.done && task.domain === domain).length;
}
var READ = {
	budget: ({ report }) => report.over ? auto("validation_attendue", `Le prévu dépasse l’enveloppe de ${euro(Math.abs(report.margin))}.`, "Les mariés tranchent une réduction.", {
		needsHuman: true,
		conflict: true
	}) : auto("mission_terminee", `Marge ${euro(report.margin)}. Prévu ${euro(report.planned)}, engagé ${euro(report.committed)}.`, "Rien à recalculer."),
	planning: ({ report, wedding }) => report.alerts.some((alert) => alert.id.startsWith("overlap")) ? auto("proposition_disponible", "Deux temps se chevauchent.", "Décaler un temps, sans écrire aux prestataires.", { conflict: true }) : auto(open(wedding, "calendrier") ? "mission_en_cours" : "en_veille", `${wedding.ceremonyStart} · ${wedding.timeline.length} temps au jour J.`, "Tenir l’enchaînement."),
	decisions: ({ report }) => report.openDecisions > 0 ? auto("validation_attendue", `${report.openDecisions} décisions ouvertes.`, "Une seule liste, à trancher par les mariés.", { needsHuman: true }) : auto("mission_terminee", "Aucune décision ouverte.", "Rester en veille."),
	memoire: ({ wedding }) => auto(wedding.vision.trim() ? "mission_terminee" : "information_manquante", wedding.vision.trim() ? wedding.vision.split("\n")[0] : "La vision n’est pas écrite.", wedding.journal[0]?.reason ?? "Rien n’a encore été mémorisé."),
	direction: () => auto("disponible", "Le président supervise les exceptions. Cet agent n’a aucun mandat.", "N’agit que si une exception remonte."),
	secretariat: ({ wedding, report }) => auto(report.openDecisions ? "mission_en_cours" : "en_veille", `${wedding.decisions.length} décisions au journal, ${wedding.journal.length} traces.`, "Préparer un brouillon. Ne pas convoquer."),
	tresorerie: ({ finance }) => auto(finance.remainingToCollectCents > 0 ? "mission_en_cours" : "en_veille", `Reste à encaisser ${(finance.remainingToCollectCents / 100).toFixed(2)} €. Fonds prestataires ${(finance.vendorFundsCents / 100).toFixed(2)} €, hors chiffre d’affaires.`, "Aucun débit n’est lancé."),
	coordination: ({ report }) => auto(report.alerts.length ? "mobilise" : "disponible", `${report.alerts.length} alertes ouvertes, ${new Set(report.alerts.map((alert) => alert.domain)).size} domaines.`, "Remobiliser seulement les agents concernés."),
	planner: ({ wedding, report }) => auto(report.openTasks ? "mission_en_cours" : "mission_terminee", `${report.openTasks} tâches ouvertes sur ${wedding.tasks.length}.`, "Proposer l’ordre, sans assigner une personne."),
	invites: ({ report, wedding }) => {
		const gap = report.guests - report.listedGuests;
		if (report.guests > wedding.venueCapacity) return auto("validation_attendue", `${report.guests} invités pour une jauge de ${wedding.venueCapacity}.`, "Réduire la liste ou changer de lieu.", {
			conflict: true,
			needsHuman: true
		});
		if (gap > 0) return auto("mission_en_cours", `${report.listedGuests} personnes nommées sur ${report.guests}. Il manque ${gap} réponses.`, "La liste se met à jour ici. Aucun RSVP n’est envoyé.");
		return auto("mission_terminee", `${report.guests} invités, liste couverte.`, "Rester en veille.");
	},
	ceremonie: ({ wedding }) => wedding.outdoor && !wedding.planB ? auto("information_manquante", "Cérémonie dehors sans plan B écrit.", "Noter le repli. Rien n’est réservé.", { needsHuman: true }) : auto("mission_terminee", `${wedding.ceremonyStart}, ${wedding.outdoor ? "dehors" : "dedans"}. ${wedding.planB || "Pas de repli demandé."}`, "Tenir l’heure."),
	reception: ({ report }) => auto("mission_terminee", `${report.meals} repas. ${euro(report.perGuest)} par personne sur le poste traiteur prévu.`, "Recalculer si la jauge change."),
	traiteur: ({ wedding, report }) => {
		const vendor = wedding.vendors.find((item) => /traiteur/i.test(item.role));
		if (!vendor || vendor.status === "manquant" || vendor.status === "indisponible") return auto("proposition_disponible", `${report.meals} repas sans traiteur confirmé.`, "Suggestion seulement. Aucune commande.", { needsHuman: true });
		if (vendor.status === "option") return auto("validation_attendue", `${vendor.name} est encore en option pour ${report.meals} repas.`, "Noter le oui ou le non reçu.", { needsHuman: true });
		return auto("mission_terminee", `${vendor.name} · ${report.meals} repas · ${euro(report.catering)}.`, "Ajuster le nombre si la liste change.");
	},
	placement: ({ report }) => report.seats < report.guests ? auto("proposition_disponible", `${report.seats} places pour ${report.guests} invités.`, `Prévoir ${report.tablesNeeded} tables de capacité courante.`, { conflict: true }) : auto("mission_terminee", `${report.seats} places pour ${report.guests} invités.`, "Rien à ajouter."),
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
	vigilance: ({ wedding, report }) => wedding.outdoor && wedding.weatherRisk === "pluie" && !wedding.planB ? auto("bloque", "Pluie notée, sans repli utilisable.", "Écrire le plan B avant de continuer.", {
		conflict: true,
		needsHuman: true,
		blockedBy: "Plan B absent"
	}) : auto(report.alerts.some((alert) => alert.domain === "securite") ? "en_analyse" : "disponible", wedding.planB || "Pas d’alerte de sécurité ouverte.", "Signaler, ne pas déclarer."),
	accessibilite: ({ wedding }) => auto(wedding.accessibility ? "mission_terminee" : "information_manquante", wedding.accessibility ? "Contrainte d’accès notée dans la vision." : "L’accessibilité n’est pas précisée.", "Ne pas supposer un accès."),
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
	comptabilite: ({ finance }) => auto("mission_terminee", `Résultat propre ${(finance.platformRevenueCents / 100).toFixed(2)} €. Fonds des prestataires tenus à part.`, "Export de mapping seulement. Pas une comptabilité certifiée."),
	facturation: ({ wedding }) => auto(wedding.agency?.missions.length ? "mission_en_cours" : "en_veille", `${wedding.agency?.missions.length ?? 0} missions chiffrées, aucune facture officielle.`, "Préparer les lignes. Ne pas numéroter."),
	devis: ({ wedding }) => auto(wedding.agency?.missions.some((item) => item.state === "devis_accepte" || item.state === "contractualisee") ? "validation_attendue" : "en_veille", "Les prix déclarés ne valent pas devis accepté.", "Afficher le montant avant tout accord.", { needsHuman: true }),
	echeanciers: ({ finance }) => auto(finance.invoicedCents > 0 ? "mission_terminee" : "en_veille", finance.invoicedCents > 0 ? `Échéances projetées ${(finance.invoicedCents / 100).toFixed(2)} €. Un acompte de 0 % ne crée aucune ligne.` : "Pas d’échéancier engagé.", "Recalculer les lignes ouvertes seulement."),
	relances: () => auto("proposition_disponible", "Les relances se calculent. Aucun message ne part.", "Configurer un service avant tout envoi.", { blockedBy: null }),
	rapprochement: () => auto("information_manquante", "Aucun relevé bancaire. Le journal de démonstration n’est pas une banque.", "Ne pas rapprocher un compte imaginaire."),
	rh: () => auto("non_implemente", "Fiche artiste possible. Aucun dossier salarié ouvert.", "Ne pas inventer un contrat de travail.", { blockedBy: "Employeur non désigné" }),
	spectacle: () => auto("non_implemente", "Activité de spectacle non déclarée.", "Ne pas produire une déclaration.", { blockedBy: "Éligibilité non confirmée" }),
	guso: () => auto("non_implemente", "Dossier GUSO non préparé.", "Pièces et employeur éligible requis.", { blockedBy: "Service externe" }),
	paie: () => auto("bloque", "Le net et les cotisations ne sont pas calculés.", "Aucun bulletin. Le président ne s’auto-approuve pas.", {
		needsHuman: true,
		blockedBy: "Taux officiels absents"
	}),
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
	orientation: () => auto("disponible", hardship().orientations.map((item) => item.name).join(", ") + ".", "Aucun guichet n’est contacté.")
};
var OPS = [
	spec("budget", "Budget", "coordinateur", "Budget", "Tenir les chiffres.", ["Recalculer prévu, engagé, marge"], "Dépenses", [
		"budget",
		"creation",
		"invites"
	], "Un écart se montre, il ne se corrige pas seul.", "executable", [], "automatique", "La marge est juste.", "Lire et calculer."),
	spec("planning", "Planning", "coordinateur", "Planning", "Tenir le temps.", ["Voir les collisions"], "Horaire", [
		"date",
		"imprevu",
		"creation"
	], "Deux temps trop proches deviennent une alerte.", "executable", ["ceremonie"], "automatique", "L’enchaînement est lisible.", "Proposer un décalage."),
	spec("decisions", "Décisions", "coordinateur", "Décisions", "Rassembler les arbitrages.", ["Une liste unique"], "Décisions", [
		"decision",
		"invites",
		"refus"
	], "Rien n’est tranché à la place des mariés.", "executable", ["engagements"], "humain", "Chaque oui est daté.", "Préparer, ne pas signer."),
	spec("memoire", "Mémoire", "coordinateur", "Mémoire", "Garder ce qui a été retenu.", ["Journaliser le scénario"], "Vision, journal", [
		"information",
		"decision",
		"creation"
	], "On ne mémorise qu’un scénario retenu.", "executable", [], "delegue", "L’historique reste local.", "Écrire dans ce mariage."),
	spec("direction", "Direction stratégique", "direction", "Mémoire", "Préparer les exceptions pour le président.", ["Lister ce qui exige un humain"], "Alertes bloquantes", ["creation", "imprevu"], "Aucun mandat juridique.", "executable", ["controle"], "humain", "Le président voit l’exception, pas chaque tâche.", "Lecture."),
	spec("secretariat", "Secrétariat", "direction", "Décisions", "Tenir les traces.", ["Brouillon de compte rendu"], "Journal", ["decision", "creation"], "Ne convoque personne.", "partiel", ["decisions"], "delegue", "Le brouillon existe, il n’est pas envoyé.", "Rédiger localement."),
	spec("tresorerie", "Trésorerie", "direction", "Budget", "Séparer les flux.", ["Lire les échéances"], "Centimes", [
		"echeance",
		"budget",
		"invites"
	], "Les fonds des prestataires ne sont pas un produit.", "executable", ["echeanciers", "comptabilite"], "automatique", "Les trois modèles d’argent restent distincts.", "Calculer. Ne pas virer."),
	spec("coordination", "Coordination générale", "direction", "Planning", "Distribuer sans boucle.", ["Choisir les agents concernés"], "Événement", [
		"creation",
		"invites",
		"date",
		"refus",
		"proposition",
		"budget",
		"echeance",
		"imprevu",
		"information",
		"decision"
	], "Un agent n’est pas rappelé deux fois pour le même événement.", "executable", [], "automatique", "Pas de mission dupliquée.", "Orchestrer."),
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
	spec("imprevus", "Imprévus", "metier", "Planning", "Lire collisions et indisponibilités.", ["Reprendre les alertes ouvertes"], "Alertes", [
		"imprevu",
		"refus",
		"date"
	], "Ne crée pas un prestataire de remplacement.", "executable", ["vigilance", "prestataires"], "automatique", "L’imprévu a une suite humaine.", "Signaler."),
	spec("engagements", "Engagements", "metier", "Décisions", "Relire les pièces.", ["Compter les non-signés"], "Contrats", [
		"proposition",
		"refus",
		"decision"
	], "Ne signe pas.", "partiel", ["contrats"], "humain", "Aucun contrat n’est envoyé.", "Relire."),
	spec("cagnotte", "Cagnotte", "metier", "Budget", "Lire l’objectif saisi.", ["Comparer indiqué et objectif"], "Cagnotte", ["budget"], "Ce n’est pas un don.", "executable", ["fiscalite"], "automatique", "Le montant saisi est repris tel quel.", "Lire."),
	spec("prestataires", "Prestataires", "metier", "Planning", "Classer les participations ouvertes.", ["Compter suggestions et options"], "Prestataires", ["proposition", "refus"], "Pas de favoritisme, pas de réservation.", "executable", [
		"decoration",
		"photo",
		"musique",
		"traiteur"
	], "automatique", "Chaque poste a un état honnête.", "Suggérer."),
	spec("comptabilite", "Comptabilité", "administratif", "Budget", "Séparer le produit et les fonds d’autrui.", ["Lire le journal de démonstration"], "Centimes", ["echeance", "budget"], "Pas une comptabilité certifiée.", "executable", ["tresorerie"], "automatique", "Les fonds prestataires sont isolés.", "Exporter un brouillon."),
	spec("facturation", "Facturation", "administratif", "Budget", "Projeter des lignes.", ["Compter les missions"], "Missions", ["proposition", "echeance"], "Aucune facture légale.", "partiel", ["devis"], "delegue", "Les lignes sont des brouillons.", "Préparer."),
	spec("devis", "Devis", "administratif", "Budget", "Montrer le prix avant l’accord.", ["Lire l’état"], "Prix", ["proposition"], "Un prix déclaré n’est pas une acceptation.", "partiel", ["facturation"], "humain", "Le devis attend un oui humain.", "Préparer."),
	spec("echeanciers", "Échéanciers", "administratif", "Budget", "Calculer acomptes et soldes.", ["Centimes, dernière ligne ajustée"], "Échéancier", [
		"echeance",
		"date",
		"budget"
	], "0 % ne crée aucune transaction. Un contrat accepté ne change pas sans avenant.", "executable", ["devis", "tresorerie"], "automatique", "La somme des lignes égale le prix.", "Calculer."),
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
	spec("orientation", "Orientation vers les droits", "inclusion", "Mémoire", "Nommer des guichets publics.", ["Ne pas les appeler"], "Annuaires", ["information"], "Aucun dossier n’est transmis.", "executable", ["droits"], "humain", "Le lien est une adresse, pas une démarche faite.", "Indiquer.")
];
function spec(id, title, pole, coordinator, objective, missions, data, triggers, rules, capability, dependsOn, autonomy, success, permissions) {
	return {
		id,
		title,
		pole,
		coordinator,
		objective,
		missions,
		data,
		triggers,
		rules,
		capability,
		dependsOn,
		autonomy,
		success,
		permissions
	};
}
var BY_ID = new Map(OPS.map((agent) => [agent.id, agent]));
function contextOf(wedding) {
	return {
		wedding,
		report: assess(wedding),
		finance: snapshotFinances(wedding)
	};
}
function readAgent(id, ctx) {
	const agent = BY_ID.get(id);
	if (!agent) throw new Error(`Agent inconnu : ${id}`);
	const read = READ[id];
	if (!read) throw new Error(`Agent sans logique : ${id}`);
	return {
		...agent,
		...read(ctx)
	};
}
function survey(wedding) {
	const ctx = contextOf(wedding);
	return OPS.map((agent) => readAgent(agent.id, ctx));
}
var TRIGGER = {
	creation: [
		"coordination",
		"planner",
		"direction",
		"invites",
		"budget",
		"memoire",
		"conformite"
	],
	budget: [
		"budget",
		"tresorerie",
		"traiteur",
		"cagnotte",
		"echeanciers",
		"comptabilite"
	],
	invites: [
		"invites",
		"placement",
		"traiteur",
		"reception",
		"budget",
		"logistique",
		"transport",
		"hebergement",
		"communication",
		"contrats",
		"tresorerie",
		"vigilance",
		"decisions",
		"memoire"
	],
	date: [
		"planning",
		"ceremonie",
		"logistique",
		"communication",
		"echeanciers",
		"imprevus"
	],
	proposition: [
		"prestataires",
		"decoration",
		"photo",
		"musique",
		"devis",
		"facturation",
		"engagements"
	],
	refus: [
		"prestataires",
		"imprevus",
		"decisions",
		"traiteur",
		"decoration",
		"photo"
	],
	echeance: [
		"echeanciers",
		"tresorerie",
		"relances",
		"comptabilite",
		"controle",
		"paie"
	],
	imprevu: [
		"vigilance",
		"ceremonie",
		"imprevus",
		"planning",
		"direction"
	],
	information: [
		"memoire",
		"accessibilite",
		"art",
		"souvenirs",
		"donnees",
		"assurances",
		"etatcivil",
		"regimes",
		"droits",
		"veille"
	],
	decision: [
		"decisions",
		"secretariat",
		"engagements",
		"contrats",
		"memoire",
		"conformite"
	]
};
function agentsFor(event) {
	const seen = /* @__PURE__ */ new Set();
	const ordered = [];
	for (const id of TRIGGER[event]) {
		if (seen.has(id) || !BY_ID.has(id)) continue;
		seen.add(id);
		ordered.push(id);
	}
	return ordered;
}
function tally(agents) {
	return {
		auto: agents.filter((agent) => agent.autonomy === "automatique" && agent.capability === "executable" && !agent.needsHuman && agent.status !== "bloque" && agent.status !== "non_implemente").length,
		validation: agents.filter((agent) => agent.status === "validation_attendue" || agent.needsHuman).length,
		human: agents.filter((agent) => agent.needsHuman).length,
		conflicts: agents.filter((agent) => agent.conflict).length,
		resolved: agents.filter((agent) => agent.conflict && agent.status !== "bloque" && agent.status !== "non_implemente").length,
		blocked: agents.filter((agent) => agent.status === "bloque" || agent.status === "non_implemente" || agent.capability === "externe").length,
		errors: 0
	};
}
function cooperate(before, after, event) {
	const next = contextOf(after);
	const prev = contextOf(before);
	const agents = agentsFor(event).map((id) => {
		const now = readAgent(id, next);
		const was = readAgent(id, prev);
		return now.result === was.result ? now : {
			...now,
			status: now.status === "mission_terminee" || now.status === "en_veille" || now.status === "disponible" ? "mobilise" : now.status
		};
	});
	const meals = `${prev.report.meals} → ${next.report.meals} repas`;
	const seats = `${prev.report.seats} → ${next.report.seats} places`;
	const margin = `${euro(prev.report.margin)} → ${euro(next.report.margin)}`;
	return {
		event,
		headline: event === "invites" ? `La flotte a relu le projet. Invités ${prev.report.guests} → ${next.report.guests}. Placement ${seats}. Traiteur ${meals}, ${euro(prev.report.catering)} → ${euro(next.report.catering)}. Marge ${margin}. Les textes restent en brouillon. Aucune réservation, aucun paiement.` : `${agents.length} agents concernés. ${agents.map((agent) => `${agent.title} : ${agent.result}`).slice(0, 4).join(" ")}`,
		agents,
		...tally(agents)
	};
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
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
var authorizeDemo = createServerFn({ method: "POST" }).validator(object({
	channel: _enum(["demo", "live"]),
	actor: Actor,
	action: Action,
	weddingId: string().min(1).max(80),
	actorWeddingId: string().max(80).optional(),
	providerId: string().max(80).optional(),
	missionProviderId: string().max(80).optional(),
	beneficiaryId: string().max(80).optional()
})).handler(createSsrRpc("f6ae9c650676e7aea258c7c6414e0a0fbc6887efe86184ccc086bf4bff748fd3"));
var controlDay = createServerFn({ method: "POST" }).validator(object({
	channel: literal("demo"),
	today: string().regex(/^\d{4}-\d{2}-\d{2}$/),
	weddings: array(custom()).max(6)
})).handler(createSsrRpc("caa96007c7c69497e3de5cce901ef8d942fcce6da6256edd84e6b8045647d0b0"));
var ACTORS = [
	{
		id: "maries",
		label: "Mariés"
	},
	{
		id: "prestataire",
		label: "Prestataire"
	},
	{
		id: "tresorier",
		label: "Trésorier"
	},
	{
		id: "president",
		label: "Président"
	}
];
var STATE_LABEL = {
	suggestion: "Suggestion",
	a_autoriser: "À autoriser",
	invitation_envoyee: "Invitation notée",
	consultee: "Consultée",
	acceptee: "Acceptée",
	refusee: "Refusée",
	contre_proposition: "Contre-proposition",
	devis_accepte: "Devis accepté",
	contractualisee: "Contractualisée",
	acompte_recu: "Acompte reçu",
	realisee: "Prestation réalisée",
	solde_regle: "Solde réglé",
	cloturee: "Clôturée"
};
var cents = (value) => new Intl.NumberFormat("fr-FR", {
	style: "currency",
	currency: "EUR"
}).format(value / 100);
function emptyAgency() {
	return {
		halted: false,
		missions: [],
		appliedKeys: [],
		reminded: [],
		dispute: false,
		solidarityFiscal: false
	};
}
function download$1(data, name) {
	const url = URL.createObjectURL(new Blob([data], { type: "text/csv;charset=utf-8" }));
	const link = document.createElement("a");
	link.href = url;
	link.download = name;
	link.click();
	setTimeout(() => URL.revokeObjectURL(url), 800);
}
function ActorSwitch({ actor, onActor }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "money-input",
		style: { maxWidth: 280 },
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Démonstration — ce choix n’authentifie pas" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
			"aria-label": "Rôle de démonstration",
			value: actor,
			onChange: (event) => onActor(event.target.value),
			children: ACTORS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
				value: item.id,
				children: item.label
			}, item.id))
		})]
	});
}
function MissionBoard({ wedding, actor, onActor, onChange, onNote }) {
	const agency = wedding.agency ?? emptyAgency();
	const taken = new Set(agency.missions.map((mission) => mission.providerId));
	const proposals = [...new Set(CATALOG.map((item) => item.role))].flatMap((role) => {
		const best = rankProviders({
			role,
			dateISO: wedding.dateISO,
			place: wedding.place
		}).find((item) => !taken.has(item.id));
		return best ? [best] : [];
	});
	async function allow(action, extra = {}) {
		try {
			const verdict = await authorizeDemo({ data: {
				channel: "demo",
				actor,
				action,
				weddingId: wedding.id,
				actorWeddingId: actor === "maries" ? wedding.id : void 0,
				providerId: extra.providerId,
				missionProviderId: extra.missionProviderId,
				beneficiaryId: extra.beneficiaryId
			} });
			if (!verdict.allowed) {
				onNote(verdict.reason);
				return false;
			}
			return true;
		} catch {
			onNote("Contrôle d’accès indisponible. Rien n’a été modifié.");
			return false;
		}
	}
	async function keep(providerId) {
		if (!await allow("autoriser_suggestion")) return;
		const provider = CATALOG.find((item) => item.id === providerId);
		if (!provider) return;
		const built = missionFromProvider(provider, wedding, templateParts("p30"), (/* @__PURE__ */ new Date()).toISOString());
		if ("error" in built) {
			onNote(built.error);
			return;
		}
		onChange((current) => {
			const file = current.agency ?? emptyAgency();
			return {
				...current,
				agency: {
					...file,
					missions: [...file.missions, built]
				}
			};
		}, `Suggestion retenue · ${provider.role}`);
		onNote("Suggestion notée. Ce n’est pas une réservation.");
	}
	async function reply(mission, state) {
		if (!await allow("repondre_mission", {
			providerId: "p-saisons",
			missionProviderId: mission.providerId
		})) return;
		const next = moveMission(mission, state, state === "refusee" ? "Refus noté. Aucune relance." : "Réponse notée dans ce mariage.", (/* @__PURE__ */ new Date()).toISOString());
		if ("error" in next) {
			onNote(next.error);
			return;
		}
		onChange((current) => {
			const file = current.agency ?? emptyAgency();
			return {
				...current,
				agency: {
					...file,
					missions: file.missions.map((item) => item.id === mission.id ? next : item)
				}
			};
		}, state === "refusee" ? `Refus · ${mission.role}` : `Réponse · ${mission.role}`);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "view-section",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "section-title-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "section-kicker",
					children: "AGENCE"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Sélection, sans réservation" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActorSwitch, {
					actor,
					onActor
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "quiet-note",
				children: "Profils fictifs, sauf l’offre du fondateur, indiquée comme telle. Aucune disponibilité n’est inventée. Un refus laisse le rôle ouvert et montre l’alternative suivante."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "decision-list",
				children: agency.missions.map((mission) => {
					const name = CATALOG.find((item) => item.id === mission.providerId)?.name ?? mission.providerId;
					const alternatives = mission.state === "refusee" ? rankProviders({
						role: mission.role,
						dateISO: wedding.dateISO,
						place: wedding.place
					}).filter((item) => item.id !== mission.providerId).slice(0, 2) : [];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "decision-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "decision-card-top",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "category-tag",
									children: mission.founder ? "Offre du fondateur" : "Profil fictif"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: mission.state === "refusee" ? "decision-status pending" : "decision-status",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), STATE_LABEL[mission.state]]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
								name,
								" · ",
								mission.role
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: mission.why }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "option-line",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: mission.model === "direct" ? "Facture le prestataire" : mission.model === "salaire" ? "Modèle salaire" : "Prestation de la structure" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: cents(mission.priceCents) })]
							}),
							mission.installments.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "quiet-note",
								children: "Acompte 0 %. Aucune transaction."
							}) : null,
							mission.installments.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "feature-detail",
								children: [
									row.kind,
									" · ",
									row.due,
									" · ",
									cents(row.amountCents),
									" · ",
									row.status
								]
							}, row.id)),
							mission.state === "consultee" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									display: "flex",
									gap: 8,
									flexWrap: "wrap",
									marginTop: 12
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										className: "inline-action",
										type: "button",
										onClick: () => void reply(mission, "acceptee"),
										children: "Accepter la mission"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										className: "inline-action",
										type: "button",
										onClick: () => void reply(mission, "refusee"),
										children: "Refuser"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										className: "inline-action",
										type: "button",
										onClick: () => void reply(mission, "contre_proposition"),
										children: "Contre-proposition"
									})
								]
							}),
							alternatives.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "quiet-note",
								children: [
									"Alternatives : ",
									alternatives.map((item) => `${item.name} (${cents(item.priceCents)})`).join(" · "),
									". Rien n’est retenu."
								]
							})
						]
					}, mission.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				style: {
					fontWeight: 500,
					marginTop: 28
				},
				children: "Autres besoins encore ouverts"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "task-list",
				children: proposals.slice(0, 8).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "task-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "task-main",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							item.name,
							" · ",
							item.role,
							item.founder ? " · offre du fondateur" : ""
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
							cents(item.priceCents),
							" · ",
							item.missing.join(" ") || "Critères déclarés couverts."
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "inline-action",
						type: "button",
						onClick: () => void keep(item.id),
						children: "Noter la suggestion"
					})]
				}, item.id))
			})
		]
	});
}
function FinancesView({ wedding, actor, onActor, onChange, onNote }) {
	const figures = snapshotFinances(wedding);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const sheet = artistSheet({
		name: FOUNDERS.artistName,
		craft: "Saxophone",
		status: "à confirmer par l’employeur",
		employer: "non désigné",
		eligibleEmployer: false,
		dates: wedding.dateLabel,
		place: wedding.place,
		nature: "représentation",
		grossCents: 12e4
	});
	const rows = [
		["Budget prévisionnel", figures.forecastCents],
		["Contractualisé", figures.contractedCents],
		["Facturé en brouillon", figures.invoicedCents],
		["Encaissé", figures.collectedCents],
		["Remboursé", figures.paidOutCents],
		["Reste à encaisser", figures.remainingToCollectCents],
		["Trésorerie de la structure", figures.treasuryCents],
		["Engagements futurs", figures.futureCommitmentsCents],
		["Commissions", figures.commissionCents],
		["Fonds des prestataires", figures.vendorFundsCents],
		["Résultat propre", figures.forecastResultCents]
	];
	async function gate(action, channel, beneficiaryId) {
		try {
			const verdict = await authorizeDemo({ data: {
				channel,
				actor,
				action,
				weddingId: wedding.id,
				actorWeddingId: actor === "maries" ? wedding.id : void 0,
				beneficiaryId
			} });
			if (!verdict.allowed) {
				onNote(verdict.reason);
				return false;
			}
			return true;
		} catch {
			onNote("Contrôle d’accès indisponible. Rien n’a été modifié.");
			return false;
		}
	}
	async function simulate(installmentId, missionId) {
		if (!await gate("encaisser_demo", "demo")) return;
		if (wedding.agency?.halted) {
			onNote("Arrêt d’urgence. Aucun mouvement.");
			return;
		}
		onChange((current) => {
			const file = current.agency ?? emptyAgency();
			let keys = file.appliedKeys;
			const missions = file.missions.map((mission) => {
				if (mission.id !== missionId) return mission;
				const row = mission.installments.find((item) => item.id === installmentId);
				if (!row) return mission;
				const result = applyWebhook(mission.installments, keys, {
					key: row.key,
					installmentId,
					type: "paid"
				}, true, file.halted);
				if (!result.ok) return mission;
				keys = result.keys;
				return {
					...mission,
					installments: result.rows
				};
			});
			return {
				...current,
				agency: {
					...file,
					missions,
					appliedKeys: keys
				}
			};
		}, "Webhook sandbox simulé");
		onNote("Encaissement simulé. Aucun argent n’a bougé.");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "subpage-heading",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Finances" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Chiffres de démonstration, en centimes. Les sommes des prestataires indépendants ne sont pas le chiffre d’affaires de la structure. Aucun paiement réel." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActorSwitch, {
				actor,
				onActor
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "feature-grid",
			children: [rows.map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "feature-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: cents(value) })]
			}, label)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "feature-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Charges sociales estimées" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Non calculées" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "feature-detail",
						children: "Les taux officiels ne sont pas embarqués."
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "view-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "section-kicker",
					children: "ÉCHÉANCES"
				}),
				(wedding.agency?.missions ?? []).map((mission) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						style: { fontWeight: 500 },
						children: mission.role
					}),
					mission.installments.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "quiet-note",
						children: "Aucune transaction."
					}),
					mission.installments.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "decision-line",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: row.status === "recue" ? "status-dot done" : "status-dot pending" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								row.kind,
								" · ",
								row.due,
								" · ",
								cents(row.amountCents),
								" · ",
								row.status,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: row.kind === "arrhes" ? "Arrhes, distinctes d’un acompte." : "Acompte, échéance ou solde." })
							] }),
							row.status === "prevue" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "inline-action",
								type: "button",
								onClick: () => void simulate(row.id, mission.id),
								children: "Simuler le webhook"
							})
						]
					}, row.id))
				] }, mission.id)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						display: "flex",
						gap: 8,
						flexWrap: "wrap",
						marginTop: 16
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "inline-action",
							type: "button",
							onClick: () => void gate("encaisser_demo", "live"),
							children: "Tenter un encaissement réel"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "inline-action",
							type: "button",
							onClick: async () => {
								if (!await gate("exporter", "demo")) return;
								download$1(pennylaneCsv(wedding), "aime-pennylane-demo.csv");
								onNote("CSV de mapping. Ce n’est pas une comptabilité certifiée.");
							},
							children: "Exporter le journal"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "inline-action",
							type: "button",
							disabled: busy,
							onClick: async () => {
								setBusy(true);
								try {
									const result = await controlDay({ data: {
										channel: "demo",
										today: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
										weddings: [wedding]
									} });
									onNote(result.findings[0]?.detail ?? result.reason);
								} catch {
									onNote("Contrôle du jour indisponible.");
								} finally {
									setBusy(false);
								}
							},
							children: "Contrôle du jour"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "inline-action",
							type: "button",
							onClick: async () => {
								if (!await gate("approuver_paie", "demo", "p-mez")) return;
								onNote("Préparation notée. Aucun bulletin n’est émis.");
							},
							children: "Approuver la paie du fondateur"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "inline-action",
							type: "button",
							onClick: async () => {
								if (!await gate("arret_urgence", "demo")) return;
								onChange((current) => ({
									...current,
									agency: {
										...current.agency ?? emptyAgency(),
										halted: true
									}
								}), "Arrêt d’urgence");
								onNote("Dossier suspendu. Les calculs restent lisibles, les mouvements s’arrêtent.");
							},
							children: "Arrêt d’urgence"
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "view-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "section-kicker",
					children: "ARTISTE"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
					sheet.identity,
					" · ",
					FOUNDERS.legalName
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					sheet.craft,
					". Statut ",
					sheet.declaredStatus,
					". Brut saisi ",
					cents(sheet.grossCents ?? 0),
					". Net, cotisations et coût employeur : non calculés. ",
					sheet.gusoNote,
					" ",
					sheet.limit
				] })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "memory-quote",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "section-kicker",
					children: "ARCHITECTURE RETENUE"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Modèle A, prestataire indépendant : Stripe Connect en charge directe, encaissement sur son compte après onboarding hébergé. La commission, si elle existe, doit être affichée." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Modèle B, prestation globale de la structure : charge de destination, la structure est marchande. Modèle C, salaire : circuit distinct, jamais une facture." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Revolut Business indique aujourd’hui les associations sans but lucratif comme non prises en charge. Le Revolut Pro personnel du fondateur ne reçoit ni les fonds de l’association ni ceux des prestataires. La trésorerie associative exige un compte professionnel éligible, encore à ouvrir." })
			]
		})
	] });
}
var DOMAIN_ICON = {
	calendrier: CalendarDays,
	invites: Users,
	tables: LayoutGrid,
	budget: Wallet,
	cagnotte: PiggyBank,
	prestataires: Store,
	contrats: FileText,
	logistique: Truck,
	musique: Music,
	messages: Mail,
	souvenirs: Camera,
	securite: Shield
};
var SIZE = 640;
var C = 320;
function polar(radius, index, total) {
	const angle = index / total * Math.PI * 2 - Math.PI / 2;
	return {
		x: C + Math.cos(angle) * radius,
		y: C + Math.sin(angle) * radius,
		angle
	};
}
function Dial({ wedding, sim }) {
	const [mode, setMode] = (0, import_react.useState)("ensemble");
	const [layer, setLayer] = (0, import_react.useState)("prevu");
	const [minute, setMinute] = (0, import_react.useState)(minuteOf(wedding.ceremonyStart));
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [speed, setSpeed] = (0, import_react.useState)(1);
	const [list, setList] = (0, import_react.useState)(false);
	const [picked, setPicked] = (0, import_react.useState)("calendrier");
	const wrap = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!playing || mode !== "jour") return;
		const id = window.setInterval(() => setMinute((m) => (m + speed) % 1440), 200);
		return () => window.clearInterval(id);
	}, [
		playing,
		speed,
		mode
	]);
	const beats = layer === "simule" && sim ? sim.draft.timeline : wedding.timeline;
	const chain = new Set(sim?.chain ?? []);
	const report = layer === "simule" && sim ? sim.after : assess(wedding);
	const alerts = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const alert of report.alerts) {
			if (alert.severity === "info") continue;
			if (!map.has(alert.domain) || alert.severity === "blocking") map.set(alert.domain, alert.severity);
		}
		return map;
	}, [report]);
	const needle = polar(168, minute, 1440);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "dial-wrap",
		ref: wrap,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "subpage-heading",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Cadran" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Douze domaines, trois lectures. Rien ne se commande depuis le cercle." })] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "dial-toolbar",
				role: "toolbar",
				"aria-label": "Lecture du cadran",
				children: [
					[
						["ensemble", "Ensemble"],
						["etsi", "Et si…"],
						["jour", "Jour J"]
					].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": mode === id,
						onClick: () => setMode(id),
						children: label
					}, id)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": list,
						onClick: () => setList((v) => !v),
						children: list ? "Cercle" : "Liste"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							const node = wrap.current;
							if (!node) return;
							if (document.fullscreenElement) document.exitFullscreen();
							else node.requestFullscreen?.();
						},
						children: "Plein écran"
					})
				]
			}),
			list ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "domain-list",
				children: DOMAIN_IDS.map((id) => {
					const Icon = DOMAIN_ICON[id];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setPicked(id),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							style: {
								display: "inline-flex",
								alignItems: "center",
								gap: 8
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 15 }),
								" ",
								DOMAIN_LABEL[id]
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: alerts.get(id) === "blocking" ? "pill-blocking" : alerts.get(id) === "watch" ? "pill-watch" : "pill-info",
							children: chain.has(id) ? "lié" : alerts.get(id) ?? "stable"
						})]
					}, id);
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "dial-stage",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "dial-plot",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						className: "dial-svg",
						viewBox: `0 0 ${SIZE} ${SIZE}`,
						role: "img",
						"aria-label": "Cadran du mariage",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: C,
								cy: C,
								r: "230",
								fill: "#fff",
								stroke: "#eceae6"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: C,
								cy: C,
								r: "150",
								fill: "#fbfbfa",
								stroke: "#f0f0ec"
							}),
							mode === "jour" && Array.from({ length: 144 }, (_, i) => {
								const inner = polar(i % 6 === 0 ? 188 : 198, i, 144);
								const outer = polar(210, i, 144);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									x1: inner.x,
									y1: inner.y,
									x2: outer.x,
									y2: outer.y,
									stroke: i % 6 === 0 ? "#101010" : "#ddd",
									strokeWidth: i % 6 === 0 ? 1.2 : .6
								}, i);
							}),
							mode === "jour" && beats.map((beat) => {
								const spot = polar(beat.track === "ceremonie" ? 120 : beat.track === "prestataires" ? 98 : beat.track === "logistique" ? 76 : 54, minuteOf(beat.time), 1440);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: spot.x,
									cy: spot.y,
									r: "4",
									fill: "#607664"
								}, beat.id);
							}),
							mode === "jour" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
								x1: C,
								y1: C,
								x2: needle.x,
								y2: needle.y,
								stroke: "#101010",
								strokeWidth: "1.4"
							}),
							Array.from({ length: 12 }, (_, i) => {
								polar(18, i, 12);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: C + Math.cos(i / 12 * Math.PI * 2) * 14,
									cy: C + Math.sin(i / 12 * Math.PI * 2) * 14,
									r: "16",
									fill: "none",
									stroke: [
										"#7ec8c3",
										"#7eb6e6",
										"#b7a6e3",
										"#e3a8c4"
									][i % 4],
									strokeWidth: "0.7",
									opacity: "0.9"
								}, i);
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: C,
								y: 325,
								textAnchor: "middle",
								fontSize: "18",
								fontFamily: "Georgia, serif",
								children: mode === "ensemble" ? "AIME" : mode === "etsi" ? "Si…" : `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`
							})
						]
					}), DOMAIN_IDS.map((id, index) => {
						const Icon = DOMAIN_ICON[id];
						const pos = polar(248, index, 12);
						const severity = alerts.get(id);
						const on = picked === id || mode === "etsi" && chain.has(id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: `dial-node${on ? " on" : ""}${severity ? ` ${severity}` : ""}`,
							style: {
								left: `${pos.x / SIZE * 100}%`,
								top: `${pos.y / SIZE * 100}%`,
								transform: "translate(-50%, -50%)"
							},
							"aria-label": DOMAIN_LABEL[id],
							"aria-pressed": picked === id,
							onClick: () => setPicked(id),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {})
						}, id);
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "dial-side",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "section-kicker",
							children: DOMAIN_LABEL[picked]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							style: {
								fontWeight: 500,
								letterSpacing: "-0.4px",
								margin: 0
							},
							children: detailTitle(mode, wedding, sim)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "quiet-note",
							style: { display: "block" },
							children: detailBody(mode, picked, wedding, sim)
						}),
						mode === "jour" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "dial-toolbar",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setPlaying((v) => !v),
									"aria-pressed": playing,
									children: [
										playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 14 }),
										" ",
										playing ? "Pause" : "Lecture"
									]
								}),
								[
									1,
									5,
									15
								].map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-pressed": speed === value,
									onClick: () => setSpeed(value),
									children: ["×", value]
								}, value)),
								[
									["prevu", "Prévu"],
									["simule", "Simulé"],
									["reel", "Réel"]
								].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": layer === id,
									onClick: () => setLayer(id),
									children: label
								}, id)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "quiet-note",
									children: ["Heure", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										"aria-label": "Navigation temporelle",
										type: "range",
										min: 0,
										max: 1439,
										value: minute,
										onChange: (event) => setMinute(Number(event.target.value))
									})]
								})
							]
						}),
						mode === "jour" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "domain-list",
							children: beats.map((beat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setMinute(minuteOf(beat.time)),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									beat.time,
									" · ",
									beat.title
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: beat.track })]
							}, beat.id))
						})
					]
				})]
			})
		]
	});
}
function detailTitle(mode, wedding, sim) {
	if (mode === "etsi") return sim ? sim.label : "Aucune hypothèse en cours";
	if (mode === "jour") return `Journée de ${wedding.title}`;
	return wedding.place;
}
function detailBody(mode, domain, wedding, sim) {
	if (mode === "etsi" && sim) return sim.chain.includes(domain) ? `Ce domaine entre dans la chaîne de « ${sim.label} ». ${sim.assumptions[0] ?? ""}` : "Ce domaine ne bouge pas dans l’hypothèse en cours.";
	if (mode === "jour") return `Curfew noté ${wedding.curfew}. L’aiguille est un rejeu, pas une horloge connectée au lieu.`;
	return `Lecture globale. ${DOMAIN_LABEL[domain]} reste relié aux autres domaines par le graphe, sans action automatique.`;
}
var Input = object({
	consent: literal(true),
	kind: string().trim().min(1).max(40),
	brief: string().trim().min(1).max(1600),
	context: string().max(1600)
});
var composeCreation = createServerFn({ method: "POST" }).validator((input) => Input.parse(input)).handler(createSsrRpc("56247c8b809d8d0368924e2327101b7fa2a3e24959f05d36ed289beb90a0110d"));
var p = (d) => ({
	k: "p",
	d
});
var c = (cx, cy, r) => ({
	k: "c",
	cx,
	cy,
	r
});
var l = (x1, y1, x2, y2) => ({
	k: "l",
	x1,
	y1,
	x2,
	y2
});
var r = (x, y, w, h, rx = 1.2) => ({
	k: "r",
	x,
	y,
	w,
	h,
	rx
});
var GLYPHS = {
	budget: [
		r(2.5, 8, 19, 11, 2),
		l(2.5, 12.2, 21.5, 12.2),
		r(15.2, 10.6, 4.2, 3.2, 1),
		c(17.2, 12.2, .7)
	],
	planning: [
		r(4, 5, 16, 15, 2),
		l(4, 9.2, 20, 9.2),
		l(8.5, 3, 8.5, 6.2),
		l(15.5, 3, 15.5, 6.2),
		r(7.2, 11.4, 2.2, 2.2, .3),
		r(11, 11.4, 2.2, 2.2, .3),
		r(14.8, 11.4, 2.2, 2.2, .3),
		r(7.2, 15, 2.2, 2.2, .3),
		r(11, 15, 2.2, 2.2, .3)
	],
	decisions: [
		l(5, 5, 5, 19),
		l(5, 8, 16, 8),
		l(5, 16, 16, 16),
		c(17.4, 8, 1.5),
		c(17.4, 16, 1.5)
	],
	memoire: [
		p("M4 9h16v11H4z"),
		l(4, 13, 20, 13),
		r(9, 6.2, 6, 3.2, .6),
		l(7, 16.2, 12, 16.2)
	],
	direction: [
		c(12, 12, 7.2),
		l(12, 12, 16, 8),
		c(12, 12, 1.1),
		l(12, 4.2, 12, 6),
		l(19.2, 12, 17.4, 12)
	],
	secretariat: [
		p("M6 20l8-14 2.2 1.4L8.2 20z"),
		l(14, 7.2, 18, 5),
		l(15.2, 9.4, 19.2, 7.2),
		l(8, 20, 19, 20)
	],
	tresorerie: [
		r(6, 3, 12, 18, 1.4),
		c(12, 12, 3),
		l(12, 9.2, 12, 11.2),
		l(12, 12, 13.6, 13.2)
	],
	coordination: [
		c(12, 12, 2.1),
		c(12, 4.2, 1.5),
		c(18.6, 8, 1.5),
		c(18.6, 16, 1.5),
		c(12, 19.8, 1.5),
		c(5.4, 16, 1.5),
		c(5.4, 8, 1.5),
		l(12, 9.8, 12, 5.7),
		l(13.6, 10.6, 17.2, 8.6),
		l(13.6, 13.4, 17.2, 15.4),
		l(12, 14.2, 12, 18.2),
		l(10.4, 13.4, 6.8, 15.4),
		l(10.4, 10.6, 6.8, 8.6)
	],
	planner: [
		r(5, 4, 14, 16, 1.6),
		l(5, 8.5, 19, 8.5),
		l(9, 2.6, 9, 5.4),
		l(15, 2.6, 15, 5.4),
		l(8, 12, 16, 12),
		l(8, 15.5, 13, 15.5)
	],
	invites: [c(12, 7.2, 2.7), p("M6.2 19.5c.8-4.2 2.8-6.2 5.8-6.2s5 2 5.8 6.2")],
	ceremonie: [
		c(8.6, 12.5, 3.4),
		c(15.4, 12.5, 3.4),
		l(11.6, 12.5, 12.4, 12.5)
	],
	reception: [
		r(4, 10, 16, 10, 1.2),
		l(12, 10, 12, 20),
		l(4, 14, 20, 14),
		p("M12 10c-2.2-3-6-2.2-5.2.4"),
		p("M12 10c2.2-3 6-2.2 5.2.4")
	],
	traiteur: [
		p("M7 4v6.2M5.4 4v4.2M8.6 4v4.2M7 10.2v9.5"),
		p("M16.2 4c1.6 0 2.6 1.4 2.6 3.2v2.2h-2.6V4z"),
		l(16.2, 9.4, 16.2, 19.6)
	],
	placement: [
		c(7, 7, 1.5),
		c(12, 7, 1.5),
		c(17, 7, 1.5),
		c(7, 12, 1.5),
		c(12, 12, 1.5),
		c(17, 12, 1.5),
		c(7, 17, 1.5),
		c(12, 17, 1.5),
		c(17, 17, 1.5)
	],
	decoration: [
		c(12, 10, 1.5),
		c(12, 6.2, 1.7),
		c(8.6, 8.2, 1.7),
		c(15.4, 8.2, 1.7),
		c(9.2, 12.6, 1.6),
		c(14.8, 12.6, 1.6),
		l(12, 14, 12, 20),
		l(12, 16.5, 9.2, 15)
	],
	art: [
		p("M6 13.5c0-4.6 3.4-8 7.6-8 3.4 0 5.6 2 5.6 4.4 0 1.6-1.2 2.6-2.6 2.6h-1.2c-.8 0-1.4.7-1.4 1.6 0 2.6-2 4.4-4.6 4.4-2.2 0-3.4-1.4-3.4-5z"),
		c(9.2, 9.2, .8),
		c(12.2, 8.2, .8),
		c(14.6, 10.6, .8),
		c(8.4, 12.2, .9)
	],
	musique: [
		c(8, 16.6, 2.1),
		c(16, 14.8, 2.1),
		l(10.1, 16.2, 10.1, 6.2),
		l(18.1, 14.4, 18.1, 4.6),
		l(10.1, 6.2, 18.1, 4.6),
		l(10.1, 9.2, 18.1, 7.6)
	],
	communication: [p("M4 6h16v9H9l-5 3.2z")],
	logistique: [
		p("M4 9.5l8-4 8 4-8 4z"),
		p("M4 9.5v6.5l8 4 8-4V9.5"),
		l(12, 13.5, 12, 20)
	],
	transport: [
		p("M4 15h16v3.2H4z"),
		c(7.5, 18.2, 1.6),
		c(16.5, 18.2, 1.6),
		p("M6 15l1.8-4h8.4l1.8 4"),
		l(10, 11, 10, 15)
	],
	hebergement: [
		p("M3.5 17.5V21"),
		p("M20.5 17.5V21"),
		l(3.5, 17.5, 20.5, 17.5),
		p("M3.5 17.5V14h8v3.5"),
		p("M11.5 14h9v3.5"),
		c(7.2, 11, 1.5)
	],
	photo: [
		r(3, 6.5, 18, 13, 1.6),
		p("M3 16.5l4.2-3.4 3 2.4 3.6-4.2L21 16.2"),
		c(8.2, 10.2, 1.2)
	],
	souvenirs: [
		r(5, 4, 14, 16, 1.4),
		l(9.2, 4, 9.2, 20),
		l(12, 8, 16, 8),
		l(12, 12, 16, 12)
	],
	vigilance: [
		p("M12 3.2l7.2 3v5.6c0 4.2-3 6.8-7.2 8.8-4.2-2-7.2-4.6-7.2-8.8V6.2z"),
		l(12, 8.4, 12, 13),
		c(12, 15.4, .7)
	],
	accessibilite: [
		c(12, 4.6, 1.6),
		l(12, 6.4, 12, 10.4),
		l(8.4, 8.6, 15.2, 8.6),
		l(12, 10.4, 15.6, 13.2),
		l(10.2, 10.4, 8.2, 14.2),
		c(14.8, 16.2, 3.6),
		l(11.2, 14.6, 14.8, 14.6),
		l(8.2, 14.2, 11.4, 18.6)
	],
	imprevus: [p("M13 3.2 6.2 13h4.6l-1.2 7.8L18 10.2h-5z")],
	engagements: [
		r(5.5, 3, 13, 18, 1.4),
		p("M8.5 13.2l2.2 2.2 4.4-4.6"),
		l(8.5, 8, 15, 8)
	],
	cagnotte: [
		r(4.5, 11, 15, 8, 1.4),
		l(12, 11, 12, 19),
		l(4.5, 14.5, 19.5, 14.5),
		p("M12 11c-1.8-3.2-5.6-2.6-5.2.2"),
		p("M12 11c1.8-3.2 5.6-2.6 5.2.2")
	],
	prestataires: [
		c(8, 8.5, 1.8),
		c(16, 8.5, 1.8),
		p("M4.6 16.5c.6-2.6 2-4 3.4-4s2.4 1 2.8 2.4"),
		p("M13.2 15c.5-2.4 1.8-3.6 3-3.6 1.6 0 2.8 1.4 3.2 3.8"),
		l(10.2, 16.8, 13.8, 14.2)
	],
	comptabilite: [
		r(5, 3, 14, 18, 1.6),
		l(5, 7.5, 19, 7.5),
		l(8.4, 11, 10.2, 11),
		l(13.2, 11, 15.6, 11),
		l(8.4, 14.2, 10.2, 14.2),
		l(13.2, 14.2, 15.6, 14.2),
		l(8.4, 17.4, 10.2, 17.4),
		l(13.2, 17.4, 15.6, 17.4)
	],
	facturation: [
		p("M7 3h8l3 3v15H7z"),
		l(15, 3, 15, 6),
		l(15, 6, 18, 6),
		l(10, 11, 15, 11),
		l(10, 15, 14, 15)
	],
	devis: [
		r(6, 3, 12, 18, 1.4),
		l(9, 8, 15, 8),
		l(9, 12, 15, 12),
		l(9, 16, 13, 16)
	],
	echeanciers: [
		r(3.2, 5.5, 12, 13, 1.4),
		l(3.2, 9.2, 15.2, 9.2),
		l(7, 4, 7, 6.6),
		l(12, 4, 12, 6.6),
		c(17.2, 15.2, 4),
		l(17.2, 15.2, 17.2, 13.2),
		l(17.2, 15.2, 19.4, 16.2)
	],
	relances: [
		p("M12 3.5a5 5 0 0 1 5 5v2.8l1.4 2.2H5.6L7 11.3V8.5a5 5 0 0 1 5-5z"),
		l(10, 17.6, 14, 17.6),
		c(12, 19.4, .7)
	],
	rapprochement: [
		l(12, 4, 12, 20),
		l(5, 8, 10, 8),
		l(5, 12, 10, 12),
		l(14, 10, 19, 10),
		l(14, 16, 19, 16)
	],
	rh: [
		c(9, 9, 2.2),
		p("M5 18.5c.6-3.2 2.2-4.8 4-4.8s3.2 1.4 3.6 3.2"),
		l(14, 9, 19, 9),
		l(14, 12.5, 19, 12.5),
		l(14, 16, 17.5, 16)
	],
	spectacle: [p("M4.5 8.5c2.4 2 2.4 5 0 7 2.8.4 5.2-1.2 5.2-3.5S7.3 8.1 4.5 8.5z"), p("M19.5 8.5c-2.4 2-2.4 5 0 7-2.8.4-5.2-1.2-5.2-3.5s2.4-3.9 5.2-3.5z")],
	guso: [p("M7 3h8l3 3v15H7z"), p("M10 13l2 2 4-4")],
	paie: [
		c(8.5, 12, 3.6),
		c(15.5, 12, 3.6),
		l(8.5, 12, 15.5, 12)
	],
	contrats: [
		p("M7 3h8l3 3v15H7z"),
		l(10, 12, 15, 12),
		p("M10 16c1.2-1.6 2.8-1.6 4 0")
	],
	fiscalite: [
		l(6.5, 17.5, 17.5, 6.5),
		c(8.6, 8.6, 1.7),
		c(15.4, 15.4, 1.7)
	],
	assurances: [p("M12 3.4c4.2 2.6 7.2 3.6 7.2 3.6v2.2c0 4.8-3.2 8-7.2 10-4-2-7.2-5.2-7.2-10V7s3-1 7.2-3.6z")],
	conformite: [r(5, 3.5, 14, 17, 1.6), p("M8.2 12.2l2.4 2.4 5-5.2")],
	donnees: [
		r(6, 10.5, 12, 9, 1.6),
		p("M8.5 10.5V8.2a3.5 3.5 0 0 1 7 0v2.3"),
		c(12, 15, .9)
	],
	controle: [
		c(10.5, 11, 5),
		l(14.2, 14.6, 19.5, 20),
		c(10.5, 11, 1.6)
	],
	etatcivil: [
		p("M5 20V9.2L12 4.5 19 9.2V20z"),
		l(5, 20, 19, 20),
		r(10, 13, 4, 7, .4)
	],
	administration: [
		l(3.5, 20, 20.5, 20),
		l(6.5, 20, 6.5, 9),
		l(12, 20, 12, 9),
		l(17.5, 20, 17.5, 9),
		l(3.5, 9, 20.5, 9),
		l(12, 9, 12, 4.5),
		l(9.5, 6.2, 14.5, 6.2)
	],
	notariat: [
		r(4, 4, 11, 16, 1.2),
		l(7, 8, 12, 8),
		l(7, 11.5, 12, 11.5),
		l(7, 15, 10.5, 15),
		p("M13 16c2-6 6-8 7-9-1 4-2 7-5 9z")
	],
	regimes: [c(9, 12, 4.6), c(15, 12, 4.6)],
	patrimoine: [
		p("M3.5 11.5 12 4.5l8.5 7"),
		l(6, 11.2, 6, 20),
		l(18, 11.2, 18, 20),
		l(6, 20, 18, 20),
		r(10.2, 14, 3.6, 6, .3)
	],
	droits: [
		l(12, 3.5, 12, 20),
		l(7.5, 20, 16.5, 20),
		l(4.5, 7.5, 19.5, 7.5),
		p("M4.5 7.5c-2.2 2.4-1.2 5.2.8 5.2 1.8 0 3-1.6 2.2-4"),
		p("M19.5 7.5c2.2 2.4 1.2 5.2-.8 5.2-1.8 0-3-1.6-2.2-4")
	],
	protection: [
		p("M12 3.2l7.2 3v5.6c0 4.2-3 6.8-7.2 8.8-4.2-2-7.2-4.6-7.2-8.8V6.2z"),
		c(12, 11, 1.4),
		l(12, 12.6, 12, 15.4)
	],
	assistance: [
		c(8, 8, 2),
		p("M4.6 18c.5-3 2-4.4 3.4-4.4h1.6"),
		p("M14 7h5.5v5.2L16 14.2"),
		l(14, 9.2, 17.6, 9.2)
	],
	mediation: [
		c(6.2, 8, 1.7),
		c(17.8, 8, 1.7),
		p("M3.4 16.5c.4-2.4 1.6-3.6 2.8-3.6s2 1 2.4 2.6"),
		p("M15.4 15.5c.4-2.4 1.6-3.6 2.8-3.6s2 1 2.4 2.6"),
		l(12, 11, 12, 19)
	],
	separation: [
		l(12, 3.5, 12, 10),
		l(12, 10, 5.5, 20),
		l(12, 10, 18.5, 20),
		c(5.5, 20, 1.2),
		c(18.5, 20, 1.2)
	],
	succession: [
		c(12, 4.6, 1.6),
		l(12, 6.2, 12, 12),
		l(12, 10, 6.5, 14),
		l(12, 10, 17.5, 14),
		c(6.5, 16.2, 1.5),
		c(17.5, 16.2, 1.5),
		c(12, 18.4, 1.5),
		l(6.5, 14, 6.5, 14.6),
		l(17.5, 14, 17.5, 14.6),
		l(12, 12, 12, 16.8)
	],
	veille: [p("M12 3.2l2.1 4.4 4.8.6-3.6 3.3.9 4.7L12 14.2 7.8 16.2l.9-4.7L5.1 8.2l4.8-.6z")],
	liberte: [
		p("M7 16.5c.4-5.4 9.2-5.4 10 0"),
		l(7, 16.5, 17, 16.5),
		l(12, 7.2, 12, 4.2),
		c(12, 3.2, .7)
	],
	consentement: [
		p("M8 14.5V9.2M10.2 13.6V7.4M12.4 13.2V6.6M14.4 13.4V8.2"),
		p("M8 14.5c0 3 2.2 4.6 4.6 4.6 1.6 0 3-.8 3.6-2.2l.2-2"),
		p("M16.2 11.2l1.6 1.6 3.2-3.4")
	],
	dignite: [
		c(12, 5.2, 2),
		l(12, 7.4, 12, 14),
		l(7.5, 10.5, 16.5, 10.5),
		l(12, 14, 8.6, 20),
		l(12, 14, 15.4, 20)
	],
	transparence: [
		r(4.5, 4.5, 15, 15, 1.4),
		l(4.5, 12, 19.5, 12),
		l(12, 4.5, 12, 19.5)
	],
	equite: [
		l(4, 16.5, 20, 16.5),
		l(7, 16.5, 7, 9.5),
		l(17, 16.5, 17, 9.5),
		l(4.2, 9.5, 9.8, 9.5),
		l(14.2, 9.5, 19.8, 9.5),
		l(12, 7, 12, 16.5)
	],
	confidentialite: [
		r(5.5, 10.5, 13, 9, 1.6),
		p("M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5"),
		l(8, 15, 16, 15)
	],
	contributions: [
		r(3.2, 12, 7, 6.5, 1.2),
		r(13.8, 12, 7, 6.5, 1.2),
		l(10.2, 15.2, 13.8, 15.2)
	],
	prevention: [
		p("M12 3.4 20 19H4z"),
		l(12, 9, 12, 13.4),
		c(12, 16.2, .7)
	],
	solidarite: [
		c(8, 8.5, 1.7),
		c(16, 8.5, 1.7),
		p("M4.4 17.5c.5-3 2-4.4 3.6-4.4s2.6 1.2 3.2 3"),
		p("M12.8 16c.5-2.6 1.8-3.8 3.2-3.8s2.6 1.2 3.2 3.6"),
		p("M5 12.5c2.2-3.4 11.6-3.4 14 0")
	],
	autonomie: [
		c(8.5, 7, 2),
		l(8.5, 9.2, 8.5, 15),
		l(8.5, 15, 5.6, 19.5),
		l(8.5, 15, 12, 17.2),
		l(14.5, 12, 20, 12),
		l(17.6, 9.6, 20, 12),
		l(17.6, 14.4, 20, 12)
	],
	transmission: [
		c(12, 4.4, 1.6),
		l(12, 6, 12, 11),
		l(12, 9, 6.5, 13),
		l(12, 9, 17.5, 13),
		c(6.5, 15.2, 1.6),
		c(17.5, 15.2, 1.6),
		l(6.5, 13, 6.5, 13.6),
		l(17.5, 13, 17.5, 13.6)
	],
	gouvernance: [
		r(8.5, 3.2, 7, 4.2, .8),
		r(3.2, 16, 6.2, 4.2, .8),
		r(14.6, 16, 6.2, 4.2, .8),
		l(12, 7.4, 12, 12),
		l(12, 12, 6.3, 16),
		l(12, 12, 17.7, 16)
	],
	beaute: [
		c(8, 15.5, 2.3),
		c(16, 15.5, 2.3),
		l(9.6, 14.2, 14.2, 6.2),
		l(14.4, 14.2, 9.8, 6.2),
		l(7.2, 5.2, 10.4, 7.2),
		l(16.8, 5.2, 13.6, 7.2)
	],
	artisanat: [
		p("M15 4.5c2.4.2 3.8 2.4 3.2 4.4L8.4 18.8 5 15.4 14.6 5.6"),
		c(16.8, 6.4, 1.15),
		l(6.4, 14, 9.6, 17.2)
	],
	science: [
		c(10, 12, 4.2),
		l(13.2, 15, 19, 20.2),
		l(7.2, 10.2, 12.6, 10.2),
		l(8, 12.6, 12, 12.6)
	],
	sources: [
		r(5, 4, 10, 16, 1),
		l(15, 4, 19, 8),
		l(15, 4, 15, 8),
		l(15, 8, 19, 8),
		l(8, 11, 13, 11),
		l(8, 14.5, 12, 14.5)
	],
	coherence: [
		r(4, 5, 7, 9, 1),
		r(13, 10, 7, 9, 1),
		l(9.5, 9.5, 14.5, 14.5)
	],
	calculs: [
		r(4, 3.5, 16, 17, 1.6),
		l(4, 8, 20, 8),
		l(8, 12, 11, 15),
		l(11, 12, 8, 15),
		l(14, 12.5, 17, 12.5),
		l(14, 16, 17, 16)
	],
	contradictions: [
		l(6, 6, 18, 18),
		l(18, 6, 6, 18),
		c(12, 12, 7.5)
	],
	capacites: [
		r(4, 5, 16, 14, 1.4),
		l(8, 19, 8, 16),
		l(16, 19, 16, 16),
		l(7, 19, 17, 19),
		l(9, 9, 12, 13),
		l(12, 13, 16, 8)
	],
	universelle: [
		c(12, 6, 1.6),
		l(12, 7.8, 12, 12),
		l(8, 10, 16, 10),
		c(15, 17, 3.4),
		l(12, 12, 14.2, 15)
	],
	adaptation: [
		l(5, 8, 19, 8),
		l(5, 12, 19, 12),
		l(5, 16, 19, 16),
		c(9, 8, 1.5),
		c(15, 12, 1.5),
		c(11, 16, 1.5)
	],
	caa: [
		r(3, 6, 8, 8, 1.2),
		r(13, 10, 8, 8, 1.2),
		l(7, 14, 7, 18),
		l(17, 10, 17, 6)
	],
	comprehension: [
		r(5, 4, 14, 16, 1.2),
		l(12, 4, 12, 20),
		l(8, 9, 10.5, 9),
		l(13.5, 9, 16, 9)
	],
	expression: [
		c(9, 8, 2),
		p("M6 16c.6-2.6 2-4 3-4s2 1 2.4 2.4"),
		p("M13 9h6v6l-3 2")
	],
	pressions: [
		c(8, 9, 1.8),
		c(16, 9, 1.8),
		l(11, 12, 13, 12),
		p("M12 4v3"),
		l(10, 5, 14, 5)
	],
	volonte: [
		c(8, 8, 2),
		r(12, 6, 8, 12, 1),
		l(14, 10, 18, 10),
		l(14, 13, 17, 13)
	],
	omissions: [
		r(5, 4, 14, 16, 1.2),
		p("M8 9l2 2 3-3"),
		r(8, 14, 3, 3, .4)
	],
	logement: [
		p("M4 12 L12 5 L20 12"),
		l(6, 12, 6, 20),
		l(18, 12, 18, 20),
		l(6, 20, 18, 20),
		c(12, 15, 1.2)
	],
	continuitefin: [
		r(3, 8, 14, 9, 1.4),
		l(3, 11.5, 17, 11.5),
		l(16, 14, 21, 14),
		l(19, 11.5, 21, 14),
		l(19, 16.5, 21, 14)
	],
	accompagnement: [
		c(8, 8, 1.8),
		c(15, 7, 1.8),
		p("M4.5 18c.5-3 2-4.5 3.5-4.5"),
		p("M12 18c.4-3 1.8-4.2 3-4.2"),
		l(10, 12, 13, 10)
	],
	aidants: [
		p("M6 14c2-4 4-4 6 0"),
		p("M12 14c2-4 4-4 6 0"),
		l(8, 16, 16, 16)
	],
	inclusionsociale: [
		c(12, 12, 2),
		c(12, 5, 1.4),
		c(18, 15, 1.4),
		c(6, 15, 1.4)
	],
	precarite: [
		p("M4 12 L12 5 L20 12"),
		l(7, 12, 7, 20),
		l(17, 12, 17, 20),
		l(12, 14, 12, 17),
		c(12, 18.6, .6)
	],
	orientation: [
		l(12, 3, 12, 21),
		l(12, 8, 18, 6),
		l(12, 8, 6, 10),
		l(12, 13, 17, 15)
	]
};
function marksOf(id) {
	return GLYPHS[id] ?? [c(12, 12, 4), l(12, 5, 12, 8)];
}
var ICON_SIZES = [
	16,
	24,
	32,
	48,
	64,
	96
];
var STATUS_NAME = {
	disponible: "Disponible",
	en_veille: "En veille",
	mobilise: "Mobilisé",
	en_analyse: "En analyse",
	mission_en_cours: "Mission en cours",
	information_manquante: "Information manquante",
	proposition_disponible: "Proposition disponible",
	validation_attendue: "Validation attendue",
	mission_terminee: "Mission terminée",
	bloque: "Bloqué",
	desactive: "Désactivé",
	non_implemente: "Non implémenté"
};
function AgentIcon({ id, title, size = 48, status = "disponible", stroke = 1.15 }) {
	const label = `${title ?? id}, ${STATUS_NAME[status]}`;
	const ring = ringOf(status);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 64 64",
		width: size,
		height: size,
		role: "img",
		"aria-label": label,
		style: {
			color: "#111",
			display: "block"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: label }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "32",
				cy: "32",
				r: "30",
				fill: "#fff",
				stroke: "currentColor",
				strokeWidth: "0.8",
				strokeDasharray: ring.dash,
				strokeLinecap: "round"
			}),
			ring.extra,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.2",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				transform: "translate(10 10) scale(1.83)",
				children: marksOf(id).map((mark, index) => {
					if (mark.k === "p") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: mark.d }, index);
					if (mark.k === "c") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: mark.cx,
						cy: mark.cy,
						r: mark.r
					}, index);
					if (mark.k === "l") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: mark.x1,
						y1: mark.y1,
						x2: mark.x2,
						y2: mark.y2
					}, index);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: mark.x,
						y: mark.y,
						width: mark.w,
						height: mark.h,
						rx: mark.rx ?? 0
					}, index);
				})
			})
		]
	});
}
function ringOf(status) {
	const sw = .9;
	if (status === "en_veille") return { dash: "2.2 2.4" };
	if (status === "mobilise") return { extra: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
		cx: "32",
		cy: "32",
		r: "26.5",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: sw
	}) };
	if (status === "en_analyse" || status === "mission_en_cours") return { extra: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
		d: "M32 2 A30 30 0 0 1 58 44",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.6",
		strokeLinecap: "round"
	}) };
	if (status === "proposition_disponible") return { extra: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
		d: "M32 1.2 l2.2 2.2 l-2.2 2.2 l-2.2-2.2 z",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: sw
	}) };
	if (status === "validation_attendue") return { extra: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
		cx: "32",
		cy: "2.4",
		r: "1.5",
		fill: "currentColor",
		stroke: "none"
	}) };
	if (status === "information_manquante") return { dash: "168 20" };
	if (status === "mission_terminee") return { extra: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
		d: "M46 50.5 l2.4 2.4 l5-5.4",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.2"
	}) };
	if (status === "bloque") return { extra: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
		d: "M22 42 L42 22",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: sw
	}) };
	if (status === "desactive") return { dash: "1 3.2" };
	if (status === "non_implemente") return { dash: "1.2 2.8" };
	return {};
}
var STATUS_LABEL = {
	disponible: "Disponible",
	en_veille: "En veille",
	mobilise: "Mobilisé",
	en_analyse: "En analyse",
	mission_en_cours: "Mission en cours",
	information_manquante: "Information manquante",
	proposition_disponible: "Proposition disponible",
	validation_attendue: "Validation attendue",
	mission_terminee: "Mission terminée",
	bloque: "Bloqué",
	desactive: "Désactivé",
	non_implemente: "Non implémenté"
};
function FleetBoard({ wedding }) {
	const agents = survey(wedding);
	const [selected, setSelected] = (0, import_react.useState)(agents[0]?.id ?? "budget");
	const current = agents.find((agent) => agent.id === selected) ?? agents[0];
	const operational = agents.filter((agent) => agent.capability !== "externe" && agent.status !== "non_implemente" && agent.status !== "desactive").length;
	const mobilized = agents.filter((agent) => [
		"mobilise",
		"en_analyse",
		"mission_en_cours",
		"proposition_disponible",
		"validation_attendue",
		"information_manquante"
	].includes(agent.status)).length;
	const done = agents.filter((agent) => agent.status === "mission_terminee").length;
	const ongoing = agents.filter((agent) => agent.status === "mission_en_cours" || agent.status === "en_analyse").length;
	const waiting = agents.filter((agent) => agent.status === "validation_attendue").length;
	const alerts = agents.filter((agent) => agent.status === "bloque" || agent.status === "information_manquante").length;
	const dues = (wedding.agency?.missions ?? []).flatMap((mission) => mission.installments.filter((row) => row.status === "prevue").map((row) => `${mission.role} ${row.due}`)).slice(0, 3);
	const archive = (wedding.roles ?? []).filter((role) => role.holder.trim());
	const poles = [
		["coordinateur", "Coordinateurs"],
		["direction", "Direction"],
		["metier", "Métier"],
		["administratif", "Administration"],
		["civil", "Vie civile"],
		["protection", "Protection"],
		["integrite", "Intégrité"],
		["inclusion", "Inclusion"]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "feature-grid",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "feature-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "OPÉRATIONNELS" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: operational })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "feature-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "MOBILISÉS" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: mobilized })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "feature-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "TERMINÉES" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: done })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "feature-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "EN COURS" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: ongoing })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "feature-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "DÉCISIONS ATTENDUES" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: waiting })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "feature-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "ALERTES" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: alerts })]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "quiet-note",
			children: [
				"Prochaines échéances : ",
				dues.length ? dues.join(" · ") : "aucune échéance ouverte",
				"."
			]
		}),
		archive.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "quiet-note",
			children: [
				"Nominations humaines conservées dans l’archive, sans effet sur la flotte : ",
				[...new Set(archive.map((role) => role.holder))].join(", "),
				"."
			]
		}),
		poles.map(([pole, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "view-section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "section-kicker",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fleet-grid",
				children: agents.filter((agent) => agent.pole === pole).map((agent) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: agent.id === current?.id ? "fleet-mark on" : "fleet-mark",
					"aria-pressed": agent.id === current?.id,
					onClick: () => setSelected(agent.id),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgentIcon, {
							id: agent.id,
							title: agent.title,
							size: 64,
							status: agent.status
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: agent.title }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: STATUS_LABEL[agent.status] })
					]
				}, agent.id))
			})]
		}, pole)),
		current && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgentSheet, {
			agent: current,
			agents,
			onSelect: setSelected
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "quiet-note",
			children: [OPS.length, " agents au registre. Les mariés n’en recrutent aucun."]
		})
	] });
}
function AgentSheet({ agent, agents, onSelect }) {
	const links = agent.dependsOn.map((id) => agents.find((item) => item.id === id)).filter((item) => Boolean(item));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "decision-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "decision-card-top",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "category-tag",
					children: agent.coordinator
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: agent.status === "bloque" || agent.status === "non_implemente" ? "decision-status pending" : "decision-status",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), STATUS_LABEL[agent.status]]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: agent.title }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: agent.result }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "feature-detail",
				children: ["Suite : ", agent.next]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "feature-detail",
				children: ["Objectif : ", agent.objective]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "feature-detail",
				children: ["Missions : ", agent.missions.join(" · ")]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "feature-detail",
				children: [
					"Données : ",
					agent.data,
					". Règle : ",
					agent.rules
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "feature-detail",
				children: [
					agent.capability === "executable" ? "Exécutable localement" : agent.capability === "partiel" ? "Partiel : préparation seulement" : "Dépend d’un service externe",
					" · ",
					agent.autonomy,
					" · ",
					agent.permissions
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "feature-detail",
				children: [
					"Connexions : ",
					agent.dependsOn.length ? agent.dependsOn.join(", ") : "aucune",
					agent.blockedBy ? ` · Blocage : ${agent.blockedBy}` : ""
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "feature-detail",
				children: ["Réussite : ", agent.success]
			}),
			links.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fleet-links",
				children: links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "fleet-mark",
					onClick: () => onSelect(link.id),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgentIcon, {
						id: link.id,
						title: link.title,
						size: 32,
						status: link.status
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: link.title })]
				}, link.id))
			})
		]
	});
}
var photos$1 = [
	{
		src: "/images/provence-gallery-main.jpg",
		alt: "Domaine provençal entouré de jardins"
	},
	{
		src: "/images/provence-ceremony.jpg",
		alt: "Cérémonie dans un domaine"
	},
	{
		src: "/images/provence-garden.jpg",
		alt: "Allée de jardin en Provence"
	},
	{
		src: "/images/provence-reception.png",
		alt: "Réception sous les arbres"
	}
];
function ProjectView({ wedding, onPhoto }) {
	const report = assess(wedding);
	const progress = wedding.tasks.length ? Math.round(wedding.tasks.filter((t) => t.done).length / wedding.tasks.length * 100) : 0;
	const urgent = report.alerts.filter((a) => a.severity !== "info").slice(0, 3);
	const pendingVendors = wedding.vendors.map(participationOf).filter((vendor) => vendor.suggestion?.reply === "en attente");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "detail-hero",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "photo-gallery",
				"aria-label": "Galerie du lieu",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "gallery-photo gallery-main",
						type: "button",
						onClick: () => onPhoto(0),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: photos$1[0].src,
							alt: photos$1[0].alt
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "photo-caption",
							children: "Le lieu · Provence"
						})]
					}),
					photos$1.slice(1).map((photo, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: `gallery-photo gallery-small gallery-small-${index + 1}`,
						type: "button",
						onClick: () => onPhoto(index + 1),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: photo.src,
							alt: photo.alt
						})
					}, photo.src)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "gallery-count",
						type: "button",
						onClick: () => onPhoto(0),
						children: "Voir les 4 photos"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "wedding-details",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "tags",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Mariage" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: wedding.place.split("·")[1]?.trim() || "Lieu" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [wedding.guestsTarget, " invités"] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "detail-title-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: wedding.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hero-budget",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "ENVELOPPE PRÉVUE" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: euro(wedding.budgetEnvelope) })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "facts-row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { size: 17 }), wedding.place] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { size: 17 }), wedding.dateLabel.replace(/^Samedi /, "")] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 17 }),
								wedding.guestsTarget,
								" invités"
							] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "description-block",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "À propos de votre journée" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: wedding.vision }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Une seule mémoire. Chaque chiffre modifié est relu par le moteur, sans rien envoyer ni signer." })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hero-meta",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "meta-dot" }),
							" ",
							report.days === null ? "Date à préciser" : report.days >= 0 ? `${report.days} jours avant le jour J` : "La date est passée"
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [progress, "% du plan accompli"] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "hero-progress",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: `${progress}%` } })
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "features-section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "section-title-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Les repères" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					className: "subtle-link",
					to: "/cadran",
					children: ["Ouvrir le cadran ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 15 })]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "feature-grid",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Feature, {
						kicker: "LE GRAND JOUR",
						title: wedding.dateLabel.replace(/^Samedi /, ""),
						detail: wedding.place,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { size: 17 }),
						href: "/memoire"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Feature, {
						kicker: "INVITÉS",
						title: `${wedding.guestsTarget} personnes`,
						detail: `${report.listedGuests} déjà nommées`,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 17 }),
						href: "/organisation"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Feature, {
						kicker: "PRÉVU · ENGAGÉ",
						title: euro(report.planned),
						detail: `${euro(report.committed)} engagés`,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { size: 17 }),
						href: "/budget"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Feature, {
						kicker: "À TRANCHER",
						title: wedding.decisions.find((d) => d.status === "À trancher")?.title ?? "Tout est décidé",
						detail: `${report.openDecisions} ouvertes`,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 17 }),
						href: "/decisions"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Feature, {
						kicker: "PRESTATAIRES",
						title: `${pendingVendors.length} réponses attendues`,
						detail: `${wedding.vendors.filter((vendor) => vendor.status === "confirmé").length} déjà confirmés`,
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { size: 17 }),
						href: "/prestataires"
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "view-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "section-title-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "section-kicker",
						children: "PRESTATAIRES"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Participations suggérées par la flotte" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						className: "subtle-link",
						to: "/prestataires",
						children: ["Ouvrir la page ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 15 })]
					})]
				}),
				pendingVendors.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "quiet-note",
					children: "Aucune participation n’attend de réponse."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "task-list",
					children: pendingVendors.map((vendor) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "task-row",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "task-main",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								suggestedName(vendor),
								" · ",
								vendor.role
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: vendor.suggestion?.pitch })]
						})
					}, vendor.id))
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "below-grid",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lower-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "section-title-row",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "section-kicker",
						children: "PROCHAINES ACTIONS"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Ce qui attend une main" })] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "task-list",
					children: wedding.tasks.filter((t) => !t.done).slice(0, 3).map((task) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "task-row",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "task-main",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: task.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
								task.owner,
								" · ",
								task.due
							] })]
						})
					}, task.id))
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lower-section",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "section-kicker",
						children: "RISQUES ET RECOMMANDATIONS"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						style: {
							fontWeight: 500,
							margin: "8px 0 12px"
						},
						children: "Pourquoi le moteur s’arrête là"
					}),
					urgent.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "quiet-note",
						children: "Aucun point bloquant sur les données actuelles."
					}),
					urgent.map((alert) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "decision-line",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: alert.severity === "blocking" ? "status-dot pending" : "status-dot done" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [alert.title, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
							alert.why,
							" ",
							alert.next
						] })] })]
					}, alert.id))
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "below-grid second-row",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lower-section",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "section-kicker",
						children: "DERNIER CHANGEMENT"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						style: {
							fontWeight: 500,
							marginTop: 8
						},
						children: wedding.lastEffect?.summary ?? "Aucune modification depuis l’ouverture"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "chain",
						children: (wedding.lastEffect?.deltas ?? []).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							row.label,
							" ",
							row.before,
							" → ",
							row.after
						] }, row.label))
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lower-section memory-quote",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "section-kicker",
						children: "LE FIL"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "À garder en tête" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"“",
						wedding.vision.split("\n")[0],
						"”"
					] })
				]
			})]
		})
	] });
}
function Feature({ kicker, title, detail, icon, href }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		className: "feature-card",
		to: href,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "feature-head",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: icon })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: kicker }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: title }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "feature-detail",
				children: detail
			})
		]
	});
}
function suggestedName(vendor) {
	if (vendor.suggestion?.proposedName && vendor.name === "À choisir") return vendor.suggestion.proposedName;
	return vendor.name;
}
function VendorsView({ wedding, onReply }) {
	const pending = wedding.vendors.map(participationOf).filter((vendor) => vendor.suggestion?.reply === "en attente");
	const answered = wedding.vendors.map(participationOf).filter((vendor) => vendor.suggestion && vendor.suggestion.reply !== "en attente");
	const settled = wedding.vendors.filter((vendor) => !vendor.suggestion && vendor.status === "confirmé");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "subpage-heading",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Prestataires" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "La flotte suggère une participation. Valider ou refuser note la réponse ici. Aucun message n’est envoyé, rien n’est signé ni payé. L’identité reste déclarée, pas vérifiée." })] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "view-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "section-kicker",
					children: "EN ATTENTE"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "À valider ou à refuser" }),
				pending.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "quiet-note",
					children: "Aucune suggestion en attente."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "decision-list",
					children: pending.map((vendor) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "decision-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "decision-card-top",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "category-tag",
									children: vendor.role
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "decision-status pending",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), "Suggéré"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: suggestedName(vendor) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: vendor.suggestion?.pitch }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "option-line",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Créneau" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [
									vendor.from,
									" – ",
									vendor.until,
									" · ",
									euro(vendor.cost),
									vendor.critical ? " · rôle critique" : ""
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									display: "flex",
									gap: 8,
									flexWrap: "wrap",
									marginTop: 12
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "inline-action",
									type: "button",
									onClick: () => onReply(vendor.id, "acceptée"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 14 }), " Valider la participation"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "inline-action",
									type: "button",
									onClick: () => onReply(vendor.id, "refusée"),
									children: "Refuser"
								})]
							})
						]
					}, vendor.id))
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "view-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "section-kicker",
					children: "RÉPONSES"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Déjà notées" }),
				answered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "quiet-note",
					children: "Pas encore de oui ni de non."
				}),
				answered.map((vendor) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "decision-line",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: vendor.suggestion?.reply === "acceptée" ? "status-dot done" : "status-dot pending" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						vendor.name,
						" · ",
						vendor.role,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: vendor.suggestion?.reply === "acceptée" ? "Participation acceptée. Le statut passe à confirmé, sans contrat nouveau." : "Participation refusée. Aucune relance n’est envoyée." })
					] })]
				}, vendor.id))
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "view-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "section-kicker",
					children: "DÉJÀ AU PROJET"
				}),
				settled.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "quiet-note",
					children: "Aucun prestataire confirmé en dehors des suggestions."
				}),
				settled.map((vendor) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "decision-line",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "status-dot done" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						vendor.name,
						" · ",
						vendor.role,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
							vendor.from,
							" – ",
							vendor.until,
							" · ",
							euro(vendor.cost)
						] })
					] })]
				}, vendor.id))
			]
		})
	] });
}
function BudgetView({ wedding, onExpense }) {
	const report = assess(wedding);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "subpage-heading",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Budget" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Prévu, engagé, payé, reste à payer, marge. Une saisie, partout." })] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "budget-topline",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "section-kicker",
					children: "ENVELOPPE"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: euro(wedding.budgetEnvelope) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: report.over ? "Le prévisionnel dépasse l’enveloppe." : "Le prévisionnel tient dans l’enveloppe." })
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "budget-summary",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Prévu" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: euro(report.planned) })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Engagé" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: euro(report.committed) })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Payé" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: euro(report.paid) })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "À payer" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: euro(report.remainingPay) })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Marge" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: euro(report.margin) })] })
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "expense-table",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "expense-head",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "POSTE" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PRÉVU" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ENGAGÉ" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PAYÉ" })
				]
			}), wedding.expenses.map((expense) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "expense-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "expense-name",
					children: [expense.name, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [expense.note, expense.scalesWithGuests ? " · suit les invités" : ""] })]
				}), [
					"planned",
					"committed",
					"paid"
				].map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "money-input",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "€" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						"aria-label": `${key} ${expense.name}`,
						type: "number",
						min: 0,
						defaultValue: expense[key],
						onBlur: (event) => onExpense(expense.id, key, Math.max(0, Number(event.target.value) || 0))
					}, `${expense.id}-${key}-${expense[key]}`)]
				}, key))]
			}, expense.id))]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "quiet-note",
			children: [
				"La cagnotte indique ",
				euro(wedding.potCollected),
				" collectés sur ",
				euro(wedding.potGoal),
				". Aucun paiement n’est lancé."
			]
		})
	] });
}
function OrganisationView({ wedding, onToggle }) {
	const [domain, setDomain] = (0, import_react.useState)("calendrier");
	const report = assess(wedding);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "subpage-heading",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Organisation" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				report.openTasks,
				" tâches ouvertes · ",
				report.seats,
				" places · ",
				report.tablesNeeded,
				" tables utiles"
			] })] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "chain",
			role: "tablist",
			"aria-label": "Domaines",
			children: DOMAIN_IDS.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: domain === id ? "on" : "",
				"aria-pressed": domain === id,
				onClick: () => setDomain(id),
				children: DOMAIN_LABEL[id]
			}, id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DomainBody, {
			domain,
			wedding,
			onToggle
		})
	] });
}
function DomainBody({ domain, wedding, onToggle }) {
	if (domain === "calendrier" || domain === "musique" || domain === "logistique" || domain === "messages" || domain === "souvenirs") {
		const tasks = wedding.tasks.filter((t) => t.domain === domain);
		const notes = domain === "musique" ? wedding.music : domain === "logistique" ? wedding.logistics : domain === "messages" ? wedding.messages : domain === "souvenirs" ? wedding.souvenirs : [];
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "view-section",
			children: [
				domain === "calendrier" && wedding.timeline.map((beat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "task-row",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "task-main",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							beat.time,
							" · ",
							beat.title
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
							beat.track,
							" · ",
							beat.owner
						] })]
					})
				}, beat.id)),
				notes.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "decision-line",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "status-dot done" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [item.title, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
						item.status,
						" · ",
						item.note
					] })] })]
				}, item.id)),
				tasks.map((task) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: task.done ? "task-row is-done" : "task-row",
					onClick: () => onToggle(task.id),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: task.done ? "task-check checked" : "task-check",
						children: task.done ? "✓" : ""
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "task-main",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: task.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
							task.due,
							" · ",
							task.owner
						] })]
					})]
				}, task.id))
			]
		});
	}
	if (domain === "invites") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "view-section",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "quiet-note",
			children: [
				"Cible ",
				wedding.guestsTarget,
				". Liste nommée ",
				wedding.parties.reduce((n, p) => n + p.count, 0),
				". Jauge du lieu ",
				wedding.venueCapacity,
				"."
			]
		}), wedding.parties.map((party) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "task-row",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "task-main",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: party.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
					party.count,
					" personnes · ",
					party.confirmed,
					" confirmées · ",
					party.declined,
					" refus · ",
					party.dietary || "sans régime noté"
				] })]
			})
		}, party.id))]
	});
	if (domain === "tables") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "view-section",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "feature-grid",
			children: wedding.tables.map((table) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "feature-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: table.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "feature-detail",
					children: [table.seats, " places"]
				})]
			}, table.id))
		})
	});
	if (domain === "prestataires" || domain === "contrats") {
		const rows = domain === "prestataires" ? wedding.vendors : wedding.contracts;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "view-section",
			children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "decision-line",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "status" in row && (row.status === "indisponible" || row.status === "manquant") ? "status-dot pending" : "status-dot done" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["role" in row ? `${row.role} · ${row.name}` : row.title, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
					row.status,
					" · ",
					euro("cost" in row ? row.cost : row.amount),
					"from" in row ? ` · ${row.from}–${row.until}` : "",
					"note" in row ? ` · ${row.note}` : ""
				] })] })]
			}, row.id))
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "view-section",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
			"Objectif ",
			euro(wedding.potGoal),
			", déjà indiqué ",
			euro(wedding.potCollected),
			". La cagnotte ne déclenche aucun versement."
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "quiet-note",
			children: "Le budget détaillé est dans l’onglet Budget. Les deux lisent la même enveloppe."
		})]
	});
}
function DecisionsView({ wedding, onValidate, onAdd }) {
	const [draft, setDraft] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "subpage-heading",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Décisions" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Une décision n’est validée que lorsque vous le dites." })] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "capsule-field",
			onSubmit: (event) => {
				event.preventDefault();
				if (!draft.trim()) return;
				onAdd(draft.trim());
				setDraft("");
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				"aria-label": "Nouvelle décision",
				value: draft,
				onChange: (event) => setDraft(event.target.value),
				placeholder: "Noter un choix encore ouvert"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "header-cta",
				type: "submit",
				children: "Ajouter"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "decision-list",
			style: { marginTop: 22 },
			children: wedding.decisions.map((decision) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "decision-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "decision-card-top",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "category-tag",
							children: decision.category
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: decision.status === "Validée" ? "decision-status" : "decision-status pending",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), decision.status]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: decision.title }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: decision.context }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "option-line",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Options" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: decision.options })]
					}),
					decision.status === "À trancher" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "inline-action",
						type: "button",
						onClick: () => onValidate(decision.id),
						style: { marginTop: 12 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 14 }), " Marquer comme validée"]
					})
				]
			}, decision.id))
		})
	] });
}
function MemoryView({ wedding, library, onField, onRestore, onScenario }) {
	const [story, setStory] = (0, import_react.useState)("Mariage intime de 80 invités en Provence, budget 18 000 euros, cérémonie dehors.");
	const [note, setNote] = (0, import_react.useState)(null);
	const born = genesis(story);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "subpage-heading",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Mémoire" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Une source par mariage. L’historique reste dans ce navigateur." })] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "memory-fields",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Les mariés", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					defaultValue: wedding.title,
					onBlur: (e) => onField({ title: e.target.value }, "Nom modifié")
				}, wedding.id + wedding.title)] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Date affichée", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					defaultValue: wedding.dateLabel,
					onBlur: (e) => onField({ dateLabel: e.target.value }, "Date modifiée")
				}, wedding.id + wedding.dateLabel)] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Lieu", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					defaultValue: wedding.place,
					onBlur: (e) => onField({ place: e.target.value }, "Lieu modifié")
				}, wedding.id + wedding.place)] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Invités prévus", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "number",
					defaultValue: wedding.guestsTarget,
					onBlur: (e) => onField({ guestsTarget: Math.max(0, Number(e.target.value) || 0) }, "Nombre d’invités modifié")
				}, wedding.id + String(wedding.guestsTarget))] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Enveloppe (€)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "number",
					defaultValue: wedding.budgetEnvelope,
					onBlur: (e) => onField({ budgetEnvelope: Math.max(0, Number(e.target.value) || 0) }, "Enveloppe modifiée")
				}, wedding.id + String(wedding.budgetEnvelope))] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Jauge du lieu", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "number",
					defaultValue: wedding.venueCapacity,
					onBlur: (e) => onField({ venueCapacity: Math.max(0, Number(e.target.value) || 0) }, "Jauge modifiée")
				}, `${wedding.id}-cap`)] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "wide-field",
					children: ["Vision", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						rows: 4,
						defaultValue: wedding.vision,
						onBlur: (e) => onField({ vision: e.target.value }, "Vision mise à jour")
					}, wedding.id + wedding.vision.slice(0, 12))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "wide-field",
					children: ["Plan B", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						defaultValue: wedding.planB,
						onBlur: (e) => onField({
							planB: e.target.value,
							weatherRisk: wedding.weatherRisk === "aucun" ? "noté" : wedding.weatherRisk
						}, "Plan B écrit")
					}, wedding.id + wedding.planB)]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "capsule-field",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "header-cta",
				type: "button",
				onClick: () => download(serializeLibrary(library), "aime-mariage.json"),
				children: "Exporter JSON"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "subtle-link",
				children: ["Restaurer une archive", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "sr",
					type: "file",
					accept: "application/json",
					onChange: async (event) => {
						const file = event.target.files?.[0];
						if (!file) return;
						const error = onRestore(await file.text());
						setNote(error ?? "Archive restaurée. Le consentement IA est remis à zéro.");
					}
				})]
			})]
		}),
		note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "quiet-note",
			children: note
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "view-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "section-kicker",
					children: "CRÉER UNE UNION"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Depuis une phrase" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					rows: 3,
					value: story,
					onChange: (e) => setStory(e.target.value),
					"aria-label": "Phrase de départ",
					style: {
						width: "100%",
						border: "1px solid #e6e6e3",
						padding: 12,
						margin: "10px 0"
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "chain",
					children: born.fields.map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						field.label,
						" · ",
						field.status,
						" · ",
						field.value
					] }, field.key))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "feature-grid",
					style: { marginTop: 16 },
					children: born.scenarios.map((scenario) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "feature-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: scenario.title }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
								scenario.guests,
								" invités · ",
								euro(scenario.budget)
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "feature-detail",
								children: scenario.note
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "inline-action",
								type: "button",
								style: { marginTop: 10 },
								onClick: () => onScenario(story, scenario.id),
								children: "Ouvrir ce scénario"
							})
						]
					}, scenario.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "quiet-note",
					children: "Le mariage de démonstration reste dans la liste. Les scénarios ne partagent pas leurs chiffres."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "view-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "section-kicker",
					children: "JOURNAL"
				}),
				wedding.journal.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "quiet-note",
					children: "Pas encore de modification mémorisée."
				}),
				wedding.journal.slice(0, 8).map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "decision-line",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "status-dot done" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [entry.reason, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: entry.summary })] })]
				}, entry.id))
			]
		})
	] });
}
function TeamView({ wedding, consent, onConsent, onKeep }) {
	const report = assess(wedding);
	const [kind, setKind] = (0, import_react.useState)("direction");
	const [brief, setBrief] = (0, import_react.useState)("Imagine notre mariage sur le thème du cinéma italien.");
	const [proposal, setProposal] = (0, import_react.useState)(null);
	const [message, setMessage] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	async function enrich() {
		const local = deterministicCreation(kind, brief, wedding);
		if (!mayInvokeModel(consent)) {
			setProposal(local);
			setMessage("Consentement refusé : aucun envoi. Voici la proposition déterministe.");
			return;
		}
		setBusy(true);
		try {
			const result = await composeCreation({ data: {
				consent: true,
				kind,
				brief,
				context: `${wedding.vision}\nMarge ${euro(report.margin)}`
			} });
			setProposal(result.proposal);
			setMessage(result.message);
		} catch {
			setProposal(local);
			setMessage("Service indisponible. Proposition locale conservée, rien n’a été modifié.");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "subpage-heading",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Équipe AIME" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "La flotte est déjà en place. Les mariés expriment un souhait. Les agents préparent. Les mariés décident. Personne n’est à recruter." })] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FleetBoard, { wedding }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "view-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "section-kicker",
					children: "CRÉATION"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Une proposition, puis votre validation" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "chain",
					children: CREATIVE_KINDS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: kind === item.id ? "on" : "",
						"aria-pressed": kind === item.id,
						onClick: () => setKind(item.id),
						children: item.label
					}, item.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					rows: 3,
					value: brief,
					onChange: (e) => setBrief(e.target.value),
					"aria-label": "Intention créative",
					style: {
						width: "100%",
						border: "1px solid #e6e6e3",
						padding: 12,
						marginTop: 12
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "checkline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: consent,
						onChange: (e) => onConsent(e.target.checked)
					}), "J’autorise un seul envoi de ce texte au service génératif. Il n’est pas ajouté à une mémoire distante par AIME, et rien n’est appliqué seul."]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "header-cta",
					type: "button",
					disabled: busy,
					onClick: () => void enrich(),
					children: busy ? "En cours…" : consent ? "Demander une rédaction" : "Préparer sans IA"
				}),
				message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "quiet-note",
					children: message
				}),
				proposal && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "memory-quote",
					style: { marginTop: 16 },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "section-kicker",
							children: proposal.palette
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: proposal.title }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: proposal.body }),
						proposal.constraints.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: line }, line)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "inline-action",
							type: "button",
							onClick: () => onKeep({
								id: `crea-${Date.now()}`,
								kind: proposal.kind,
								title: proposal.title,
								body: proposal.body,
								palette: proposal.palette,
								status: "retenu",
								source: consent && message.includes("rédigée") ? "génératif" : "déterministe"
							}),
							children: "Retenir dans la mémoire"
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "view-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "section-kicker",
					children: "CYCLE"
				}),
				wedding.calcLog.slice(0, 8).map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "decision-line",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "status-dot done" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [line.step, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: line.detail })] })]
				}, line.id)),
				wedding.calcLog.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "quiet-note",
					children: "Le cycle s’écrira à la prochaine modification."
				})
			]
		})
	] });
}
function download(data, name) {
	const url = URL.createObjectURL(new Blob([data], { type: "application/json" }));
	const a = document.createElement("a");
	a.href = url;
	a.download = name;
	a.click();
	setTimeout(() => URL.revokeObjectURL(url), 800);
}
var SPACES = [
	["preparer", "Préparer notre mariage civil"],
	["droits", "Comprendre nos droits"],
	["regime", "Choisir notre régime matrimonial"],
	["patrimoine", "Organiser notre patrimoine"],
	["assistance", "Assistance juridique"],
	["evolution", "Évolution de notre situation"]
];
var REGIMES = [
	{
		id: "non_indique",
		label: "Pas encore indiqué"
	},
	{
		id: "legal",
		label: "Communauté réduite aux acquêts"
	},
	{
		id: "separation",
		label: "Séparation de biens"
	},
	{
		id: "amenagee",
		label: "Communauté d’acquêts aménagée"
	},
	{
		id: "universelle",
		label: "Communauté universelle"
	},
	{
		id: "participation",
		label: "Participation aux acquêts"
	}
];
function CivilView({ wedding, onShared, onPrivate }) {
	const [space, setSpace] = (0, import_react.useState)("preparer");
	const [viewer, setViewer] = (0, import_react.useState)("a");
	const [note, setNote] = (0, import_react.useState)("");
	const file = civilOf(wedding);
	const shown = visibleCivil(file, viewer);
	const statement = regimeStatement(file.regime);
	const agents = survey(wedding).filter((agent) => agent.pole === "civil");
	const applicable = file.pieces.filter((piece) => piece.status !== "non requis");
	const ready = applicable.filter((piece) => piece.status === "préparé" || piece.status === "à confirmer").length;
	function download() {
		const text = exportDossier(wedding);
		const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
		const link = document.createElement("a");
		link.href = url;
		link.download = "dossier-preparatoire.txt";
		link.click();
		setTimeout(() => URL.revokeObjectURL(url), 800);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "subpage-heading",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Vie civile" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Un dossier préparatoire. La mairie, le notaire et l’avocat ne sont pas connectés. Rien ici n’est un acte." })] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "chain",
			children: SPACES.map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: space === id ? "on" : "",
				"aria-pressed": space === id,
				onClick: () => setSpace(id),
				children: label
			}, id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "quiet-note",
			children: [
				"Lecture de démonstration : ",
				viewer === "president" ? "président" : viewer === "agent" ? "agent" : `personne ${viewer.toUpperCase()}`,
				". Ce sélecteur n’est pas une authentification."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "chain",
			children: [
				"a",
				"b",
				"president",
				"agent"
			].map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: viewer === id ? "on" : "",
				onClick: () => setViewer(id),
				children: id === "president" ? "Président" : id === "agent" ? "Agent" : `Personne ${id.toUpperCase()}`
			}, id))
		}),
		space === "preparer" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "view-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "section-kicker",
					children: "PIÈCES"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
					ready,
					" sur ",
					applicable.length,
					" suivies"
				] }),
				file.pieces.map((piece) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "decision-line",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [piece.label, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
						piece.kind,
						" · ",
						piece.status
					] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						"aria-label": piece.label,
						value: piece.status,
						onChange: (event) => onShared((current) => withPiece(current, piece.id, event.target.value), "Liste civile préparatoire mise à jour"),
						children: [
							"manquant",
							"préparé",
							"à confirmer",
							"non requis"
						].map((status) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: status,
							children: status
						}, status))
					})]
				}, piece.id)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "money-input",
					children: ["Rendez-vous noté", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						"aria-label": "Rendez-vous",
						value: file.appointment,
						onChange: (event) => onShared((current) => withAppointment(current, event.target.value), "Rendez-vous civil noté")
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "header-cta",
					type: "button",
					onClick: download,
					children: "Exporter le dossier préparatoire"
				})
			]
		}),
		space === "droits" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "view-section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "section-kicker",
				children: "SOURCES"
			}), LAW.map((entry) => {
				const usable = sourceUsable(entry);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "decision-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: entry.title }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: usable ? entry.statement : "Conclusion suspendue : source trop ancienne ou incomplète." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "feature-detail",
							children: [
								entry.articles,
								" · ",
								entry.jurisdiction,
								" · fiche ou instrument du ",
								entry.pageVerified,
								" · relu le ",
								entry.checked
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "feature-detail",
							children: "Information générale. Ni simulation juridique, ni conseil, ni acte authentique."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: entry.url,
							children: entry.publisher
						})
					]
				}, entry.id);
			})]
		}),
		space === "regime" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "view-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "section-kicker",
					children: "RÉGIME"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "chain",
					children: REGIMES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: file.regime === item.id ? "on" : "",
						onClick: () => onShared((current) => withRegime(current, item.id), "Indication de régime, sans effet juridique"),
						children: item.label
					}, item.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: statement.text })
			]
		}),
		space === "patrimoine" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "view-section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Aucun inventaire" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Les biens ne sont pas estimés ici. Un contrat, s’il est souhaité, se prépare avec un notaire. Les contrats de prestataires du mariage restent dans Prestataires." })]
		}),
		space === "assistance" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "view-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Consultation individuelle" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "La demande reste dans la mémoire de la personne qui la prépare. Elle n’est pas copiée dans le journal commun." }),
				(viewer === "a" || viewer === "b") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						rows: 3,
						value: note,
						onChange: (event) => setNote(event.target.value),
						"aria-label": "Note privée",
						style: {
							width: "100%",
							border: "1px solid #e6e6e3",
							padding: 12
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "header-cta",
						onClick: () => {
							if (!note.trim()) return;
							onPrivate((current) => writePrivate(current, viewer, note.trim()));
							setNote("");
						},
						children: "Garder la note pour cette personne"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "inline-action",
						onClick: () => onPrivate((current) => askConsult(current, viewer, false)),
						children: "Préparer une consultation"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "inline-action",
						onClick: () => onPrivate((current) => askConsult(current, viewer, true)),
						children: "Signaler une contrainte, sans médiation"
					})
				] }),
				viewer !== "a" && viewer !== "b" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "quiet-note",
					children: "Le président et les agents ne lisent pas cet espace."
				}),
				shown.consult && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: shown.consult.violence ? "Médiation refusée. La demande n’est visible que par cette personne." : "Consultation préparée. Aucun professionnel n’est contacté. La médiation n’est pas imposée." }),
				shown.notes.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item }, item)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Partager une note, puis revenir en arrière" }),
				(viewer === "a" || viewer === "b") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "inline-action",
					onClick: () => onPrivate((current) => grantShare(current, viewer, "notes")),
					children: "Partager les notes avec l’autre personne"
				}),
				file.shares.filter((share) => !share.revoked).map((share) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "inline-action",
					onClick: () => onPrivate((current) => revokeShare(current, share.id)),
					children: ["Révoquer ", share.id]
				}, share.id))
			]
		}),
		space === "evolution" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "view-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Ce qui est commun" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"Régime indiqué : ",
					shown.regime,
					". Rendez-vous : ",
					shown.appointment || "aucun",
					"."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Les demandes privées de l’autre personne ne figurent pas ici." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fleet-grid",
					children: agents.map((agent) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "fleet-mark",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgentIcon, {
								id: agent.id,
								title: agent.title,
								size: 48,
								status: agent.status
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: agent.title }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: agent.result })
						]
					}, agent.id))
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "view-section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "section-kicker",
				children: "CONNEXIONS FUTURES"
			}), PARTNERS.map((partner) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				partner.label,
				" · ",
				partner.state
			] }, partner.id))]
		})
	] });
}
var KEY = "aime-access-v1";
function readPrefs() {
	if (typeof window === "undefined") return DEFAULT_PREFS;
	try {
		const raw = window.localStorage.getItem(KEY);
		return raw ? {
			...DEFAULT_PREFS,
			...JSON.parse(raw)
		} : DEFAULT_PREFS;
	} catch {
		return DEFAULT_PREFS;
	}
}
function applyPrefs(prefs) {
	const root = document.documentElement;
	root.dataset.a11yText = prefs.text;
	root.dataset.a11yIcons = prefs.icons;
	root.dataset.a11yContrast = prefs.contrast ? "1" : "0";
	root.dataset.a11ySpacing = prefs.spacing ? "1" : "0";
	root.dataset.a11yReadable = prefs.readable ? "1" : "0";
	root.dataset.a11yMotion = prefs.motion;
	root.dataset.a11yFocus = prefs.focus ? "1" : "0";
	root.dataset.a11ySimple = prefs.simple ? "1" : "0";
	root.dataset.a11yTargets = prefs.targets ? "1" : "0";
}
function AccessButton() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [prefs, setPrefs] = (0, import_react.useState)(DEFAULT_PREFS);
	(0, import_react.useEffect)(() => {
		const next = readPrefs();
		setPrefs(next);
		applyPrefs(next);
	}, []);
	function update(partial) {
		const next = {
			...prefs,
			...partial
		};
		setPrefs(next);
		applyPrefs(next);
		window.localStorage.setItem(KEY, JSON.stringify(next));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "access-dock",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "access-launch",
			"aria-expanded": open,
			onClick: () => setOpen((value) => !value),
			children: "Adapter"
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "access-panel",
			role: "dialog",
			"aria-label": "Réglages d’accessibilité",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Aucun diagnostic n’est demandé. Ce réglage reste sur cet appareil." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Texte", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					"aria-label": "Taille du texte",
					value: prefs.text,
					onChange: (event) => update({ text: event.target.value }),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "1",
							children: "Habituelle"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "1.15",
							children: "Plus grande"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "1.3",
							children: "Grande"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "1.5",
							children: "Très grande"
						})
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Pictogrammes", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					"aria-label": "Taille des pictogrammes",
					value: prefs.icons,
					onChange: (event) => update({ icons: event.target.value }),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "1",
							children: "Habituels"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "1.25",
							children: "Plus grands"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "1.5",
							children: "Très grands"
						})
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "checkline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: prefs.contrast,
						onChange: (event) => update({ contrast: event.target.checked })
					}), " Contraste renforcé"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "checkline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: prefs.spacing,
						onChange: (event) => update({ spacing: event.target.checked })
					}), " Espacement des lignes"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "checkline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: prefs.readable,
						onChange: (event) => update({ readable: event.target.checked })
					}), " Lisibilité renforcée"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "checkline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: prefs.targets,
						onChange: (event) => update({ targets: event.target.checked })
					}), " Grandes surfaces"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "checkline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: prefs.focus,
						onChange: (event) => update({ focus: event.target.checked })
					}), " Concentration"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "checkline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: prefs.simple,
						onChange: (event) => update({ simple: event.target.checked })
					}), " Navigation simplifiée"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Mouvement", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					"aria-label": "Mouvement",
					value: prefs.motion,
					onChange: (event) => update({ motion: event.target.value }),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "systeme",
							children: "Selon le système"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "reduit",
							children: "Réduit"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "aucun",
							children: "Sans mouvement"
						})
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "/accessibilite-inclusion",
					children: "Communication, continuité, logement"
				})
			]
		})]
	});
}
function Why({ item }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "why",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "inline-action",
			"aria-expanded": open,
			onClick: () => setOpen((value) => !value),
			children: "Pourquoi ?"
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { children: [explain(item).map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: line }, line)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
			"Qualification : ",
			item.qual,
			". Périmètre : ",
			item.scope
		] })] })]
	});
}
function ConfianceView() {
	const audit = auditFleet(OPS);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "manifesto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "section-kicker",
				children: "AIME® UNION"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "La confiance se construit." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Libres de nous unir. Protégés pour construire. Cette page ne contient aucune donnée personnelle." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Fonctionnement" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Le mariage de Camille et Gabriel est la première expérience complète. Union est le nom du produit. Chaque relation garde son nom juridique : un mariage reste un mariage, un brouillon reste un brouillon." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					audit.registered,
					" fiches d’agents. ",
					audit.deterministic,
					" lectures déterministes. ",
					audit.partial,
					" partielles. ",
					audit.external,
					" dépendantes d’un service absent. ",
					audit.generative,
					" actions génératives automatiques. Ce dernier chiffre est zéro."
				] })
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Sources et limites" }), CLAIMS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item.producer }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.limits }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Why, { item })
			] }, item.id))] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Unions préparées, pas ouvertes" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: UNION_KINDS.map(([id, label, state]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
				label,
				" · ",
				state === "experience" ? "expérience en cours" : "non développée"
			] }, id)) })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Moteur" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: COGNITION.map(([id, label, live]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
					label,
					" · ",
					live ? "relié au moteur" : "pas encore une capacité"
				] }, id)) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Créer un texte génératif exige un accord séparé, et n’est pas lancé seul. Rechercher dans des sources externes n’est pas branché." })
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Personnes, agents, correction" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Les agents préparent. Ils ne signent pas, n’envoient pas, et ne jugent personne. Matthieu Lecointre coordonne les accès. Il ne lit pas les notes privées." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Une information fausse se corrige dans l’outil, ou se conteste en la laissant au statut « contesté ». Aucun tribunal n’est saisi depuis ici." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Prestataires : identité déclarée, disponibilité déclarée, participation seulement suggérée. Une offre du fondateur est nommée et n’est pas mieux notée. Aucun avis n’est importé." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "L’accessibilité vise les WCAG 2.2 niveau AA et examine le RGAA 4. Aucune conformité n’est certifiée. Un réglage d’interface n’est pas un dossier médical. Une absence de réaction n’est pas un consentement." })
			] })
		]
	});
}
var PEOPLE = {
	lea: {
		name: "Léa",
		note: "Interface habituelle. Réglage privé, non montré à Noam."
	},
	noam: {
		name: "Noam",
		note: "Textes agrandis et phrases courtes. Réglage privé, non montré à Léa."
	}
};
function InclusionView() {
	const [who, setWho] = (0, import_react.useState)("lea");
	const [phrase, setPhrase] = (0, import_react.useState)(null);
	const [reason, setReason] = (0, import_react.useState)("Aucun choix. Le silence n’en est pas un.");
	const [scan, setScan] = (0, import_react.useState)(false);
	const [index, setIndex] = (0, import_react.useState)(0);
	const [dwell, setDwell] = (0, import_react.useState)(1500);
	const [story, setStory] = (0, import_react.useState)("");
	const [kind, setKind] = (0, import_react.useState)("souvenir");
	const [entries, setEntries] = (0, import_react.useState)([]);
	const [wish, setWish] = (0, import_react.useState)("");
	const [situation, setSituation] = (0, import_react.useState)("union_libre");
	const caseFile = foyer(situation);
	const help = hardship();
	const other = who === "lea" ? "noam" : "lea";
	(0, import_react.useEffect)(() => {
		if (!scan) return;
		const id = window.setInterval(() => setIndex((value) => (value + 1) % PHRASES.length), Math.max(dwell, 800));
		return () => window.clearInterval(id);
	}, [scan, dwell]);
	function pick(value, extra) {
		const result = choiceFrom({
			phrase: value,
			...extra
		});
		setPhrase(result.phrase);
		setReason(result.reason);
	}
	function speak(value) {
		window.speechSynthesis?.cancel();
		window.speechSynthesis?.speak(new SpeechSynthesisUtterance(value));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "manifesto inclusion",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "section-kicker",
				children: "LE MONDE AIME®"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Chacun doit pouvoir exprimer sa volonté." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "manifesto-lead",
				children: "Parce que la dignité humaine ne dépend pas de la possibilité de parler, d’écrire ou de signer."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "WCAG 2.2 niveau AA est visé. Le RGAA 4 est le référentiel examiné. Aucune conformité n’est déclarée : aucun audit n’a été fait." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Deux capsules, un projet" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"Projet commun fictif : rénover un gîte. ",
					PEOPLE[who].name,
					" voit sa présentation. ",
					PEOPLE[other].name,
					" ne voit pas ce réglage."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "chain",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: who === "lea" ? "on" : "",
						onClick: () => setWho("lea"),
						children: "Capsule de Léa"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: who === "noam" ? "on" : "",
						onClick: () => setWho("noam"),
						children: "Capsule de Noam"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: who === "noam" ? "capsule-demo large" : "capsule-demo",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: PEOPLE[who].note }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Espace commun : le gîte, les questions, les manques. Rien de médical." })]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": "Communication alternative",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Dire autrement" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Simulation. Un regard, un souffle ou l’absence de réaction ne choisit rien, et ne signe rien." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "phrase-grid",
						children: PHRASES.map((item, itemIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: scan && index === itemIndex ? "phrase on" : phrase === item ? "phrase on" : "phrase",
							"aria-pressed": phrase === item,
							onClick: () => pick(item),
							onPointerDown: () => {
								const timer = window.setTimeout(() => pick(item), dwell);
								const up = () => {
									window.clearTimeout(timer);
									window.removeEventListener("pointerup", up);
								};
								window.addEventListener("pointerup", up);
							},
							children: item
						}, item))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "chain",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setScan((value) => !value),
								children: scan ? "Arrêter le balayage" : "Balayage simulé"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => pick(PHRASES[index]),
								children: "Contacteur unique"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => pick(null, { gaze: true }),
								children: "Simuler un regard"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => pick(null, { breath: true }),
								children: "Simuler un souffle"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => pick(null, { silence: true }),
								children: "Ne rien faire"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => phrase && speak(phrase),
								children: "Lire à voix haute"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => window.speechSynthesis?.cancel(),
								children: "Arrêter la voix"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Temps de maintien", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						"aria-label": "Temps de maintien",
						value: dwell,
						onChange: (event) => setDwell(Number(event.target.value)),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: 800,
								children: "Court"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: 1500,
								children: "Moyen"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: 3e3,
								children: "Long"
							})
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: reason }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "feature-detail",
						children: "La commande oculaire et la commande par souffle ne sont pas branchées. Les boutons ci-dessus montrent seulement qu’elles ne produiraient pas un accord."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Notre histoire" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Facultatif. Aucun score d’amour, de sincérité ou de légitimité." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Texte", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					"aria-label": "Souvenir",
					value: story,
					onChange: (event) => setStory(event.target.value)
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					"aria-label": "Nature du souvenir",
					value: kind,
					onChange: (event) => setKind(event.target.value),
					children: STORY_KINDS.map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: id,
						children: label
					}, id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "inline-action",
					onClick: () => {
						if (!story.trim()) return;
						setEntries((list) => [...list, storyEntry(kind, story, who)]);
						setStory("");
					},
					children: "Garder sur cet écran"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: entries.filter((entry) => entry.shared || entry.author === who).map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
					STORY_KINDS.find((item) => item[0] === entry.kind)?.[1],
					" · ",
					entry.text,
					entry.score === null ? "" : " score interdit"
				] }, entry.id)) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "quiet-note",
					children: [
						"Un souvenir personnel de ",
						PEOPLE[other].name,
						" n’est pas affiché ici."
					]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Et si demain je ne pouvais plus m’exprimer ?" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Intention personnelle, pas un acte", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					"aria-label": "Souhait personnel",
					value: wish,
					onChange: (event) => setWish(event.target.value),
					rows: 3
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: wish.trim() ? "Noté comme intention. Rien n’est transmis, même en cas de décès." : "Rien n’est encore écrit." }),
				DEVICES.map((device) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: device.title }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						device.covers,
						" ",
						device.not
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "feature-detail",
						children: device.source
					}),
					device.url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: device.url,
						children: "Lire la source"
					})
				] }, device.id))
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Et si demain je n’étais plus là ?" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: caseFile.fiction }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "chain",
					children: SITUATIONS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: situation === item ? "on" : "",
						onClick: () => setSituation(item),
						children: item.replaceAll("_", " ")
					}, item))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					caseFile.note,
					" ",
					caseFile.notCalculated
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"Manques : ",
					caseFile.missing.join(", "),
					"."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: caseFile.questions.map((question) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: question }, question)) })
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Si le logement ou le revenu manque" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: help.limit }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: ORIENTATIONS.map(([name, role, url]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: url,
						children: name
					}),
					" — ",
					role
				] }, name)) })
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Coconception" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "LE MONDE AIME souhaite travailler avec les personnes concernées, des associations, des aidants et des professionnels. Aucun partenariat n’est acquis." }),
				A11Y_SOURCES.map((source) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: source.url,
						children: source.title
					}),
					" — ",
					source.detail
				] }, source.id))
			] })
		]
	});
}
var STEPS = [
	"Une capsule individuelle.",
	"Une seconde capsule, indépendante.",
	"Leur rapprochement est volontaire.",
	"Un espace commun apparaît.",
	"Seules les connexions autorisées sont tracées.",
	"Les agents concernés se montrent. Ils n’agissent pas seuls.",
	"Le lien peut être modifié, ou terminé.",
	"Les deux identités restent."
];
function BondStory() {
	const [step, setStep] = (0, import_react.useState)(0);
	const near = step >= 2;
	const common = step >= 3 && step < 7;
	const ended = step >= 6;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bond-story",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bond-stage",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: near ? "bond-cap near" : "bond-cap",
						style: ended ? { transform: "translateX(-24px)" } : void 0,
						children: "ME"
					}),
					common && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {
						className: "bond-plus",
						children: "+"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: near ? "bond-cap near right" : "bond-cap right",
						style: ended ? { transform: "translateX(24px)" } : void 0,
						children: "ME"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: STEPS[step] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "chain",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setStep((value) => Math.max(0, value - 1)),
					children: "Précédent"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setStep((value) => Math.min(STEPS.length - 1, value + 1)),
					children: "Suivant"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "quiet-note",
				children: [
					"Étape ",
					step + 1,
					" sur ",
					STEPS.length,
					". Le mouvement s’arrête si le système demande moins d’animation. Rien n’est engagé."
				]
			})
		]
	});
}
var INK = "#111111";
var COLORS = [
	{
		name: "Architecture",
		hex: "#61E9C8",
		role: "AI, structure"
	},
	{
		name: "Intelligente",
		hex: "#50BFFF",
		role: "Lecture, liens"
	},
	{
		name: "Mémoire",
		hex: "#B5A2FF",
		role: "Ce qui est gardé"
	},
	{
		name: "Ensemble",
		hex: "#F68BC9",
		role: "Le commun"
	}
];
var STATUSES = [
	"disponible",
	"en_veille",
	"en_analyse",
	"mission_en_cours",
	"proposition_disponible",
	"validation_attendue",
	"information_manquante",
	"mission_terminee",
	"bloque",
	"non_implemente"
];
var CHAPTERS = [
	[
		"01",
		"Identité",
		"identite"
	],
	[
		"02",
		"Fondations",
		"fondations"
	],
	[
		"03",
		"Typographie",
		"typo"
	],
	[
		"04",
		"Couleurs",
		"couleurs"
	],
	[
		"05",
		"Grille",
		"grille"
	],
	[
		"06",
		"Pictogrammes",
		"pictos"
	],
	[
		"07",
		"Composants",
		"composants"
	],
	[
		"08",
		"Capsule",
		"capsule"
	],
	[
		"09",
		"Rosace",
		"cadran"
	],
	[
		"10",
		"Agents",
		"agents"
	],
	[
		"11",
		"États",
		"etats"
	],
	[
		"12",
		"Connexions",
		"liens"
	],
	[
		"13",
		"Accessibilité",
		"a11y"
	],
	[
		"14",
		"Laboratoire",
		"labo"
	]
];
var DOMAINS = [
	{
		id: "calendrier",
		label: "Calendrier",
		icon: "planning",
		agents: [
			"ceremonie",
			"planner",
			"imprevus"
		]
	},
	{
		id: "invites",
		label: "Invités",
		icon: "invites",
		agents: [
			"placement",
			"reception",
			"communication"
		]
	},
	{
		id: "tables",
		label: "Tables",
		icon: "placement",
		agents: ["reception"]
	},
	{
		id: "budget",
		label: "Budget",
		icon: "budget",
		agents: [
			"tresorerie",
			"echeanciers",
			"cagnotte"
		]
	},
	{
		id: "prestataires",
		label: "Prestataires",
		icon: "prestataires",
		agents: [
			"traiteur",
			"photo",
			"decoration"
		]
	},
	{
		id: "logistique",
		label: "Logistique",
		icon: "logistique",
		agents: ["transport", "hebergement"]
	},
	{
		id: "musique",
		label: "Musique",
		icon: "musique",
		agents: ["art", "ceremonie"]
	},
	{
		id: "messages",
		label: "Messages",
		icon: "communication",
		agents: ["secretariat"]
	},
	{
		id: "souvenirs",
		label: "Mémoire",
		icon: "memoire",
		agents: ["souvenirs", "art"]
	},
	{
		id: "securite",
		label: "Vigilance",
		icon: "vigilance",
		agents: ["accessibilite", "imprevus"]
	},
	{
		id: "contrats",
		label: "Contrats",
		icon: "contrats",
		agents: ["engagements", "notariat"]
	},
	{
		id: "cagnotte",
		label: "Cagnotte",
		icon: "cagnotte",
		agents: ["fiscalite"]
	}
];
function DesignSystemView() {
	const [size, setSize] = (0, import_react.useState)(48);
	const [stroke, setStroke] = (0, import_react.useState)(1.15);
	const [gap, setGap] = (0, import_react.useState)(18);
	const [reading, setReading] = (0, import_react.useState)("metiers");
	const [status, setStatus] = (0, import_react.useState)("disponible");
	const [layout, setLayout] = (0, import_react.useState)("grille");
	const [links, setLinks] = (0, import_react.useState)(true);
	const [motion, setMotion] = (0, import_react.useState)(false);
	const [contrast, setContrast] = (0, import_react.useState)(false);
	const [selected, setSelected] = (0, import_react.useState)("budget");
	const [domain, setDomain] = (0, import_react.useState)(DOMAINS[0].id);
	const agent = OPS.find((item) => item.id === selected) ?? OPS[0];
	const activeDomain = DOMAINS.find((item) => item.id === domain) ?? DOMAINS[0];
	const reduced = (0, import_react.useMemo)(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "ds",
		style: {
			color: contrast ? "#000" : INK,
			background: "#fff"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "ds-hero",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "section-kicker",
						children: "AIME®"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Agentic Design System" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Plans, instruments, traits fins. Le blanc reste le fond. Les quatre couleurs ne servent qu’à nommer." })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "ds-toc",
				"aria-label": "Chapitres",
				children: CHAPTERS.map(([n, label, id]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: `#${id}`,
					children: [
						n,
						" ",
						label
					]
				}, id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "identite",
				className: "ds-section",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "01 Identité" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "AIME® — Architecture Intelligente de la Mémoire Ensemble. Le signe est une rosace tracée, pas un sceau plein." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rosace$1, { size: 120 })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "fondations",
				className: "ds-section",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "02 Fondations" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Fond blanc. Encre noire. Contour de 1,15 sur la grille 64. Aucun bouton dégradé, aucun cadran rempli, aucun emoji." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "ds-row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ds-swatch",
								style: {
									background: "#fff",
									border: "1px solid #111"
								},
								children: "Blanc"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ds-swatch",
								style: {
									background: "#111",
									color: "#fff"
								},
								children: "Encre"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ds-swatch",
								style: { background: "#f7f7f5" },
								children: "Papier"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "typo",
				className: "ds-section",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "03 Typographie" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "ds-sans",
						children: "Outfit pour l’interface. Cette page et les pictogrammes de l’équipe l’utilisent."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "ds-serif",
						children: "Georgia pour les titres éditoriaux du mariage. Le reste de l’application conserve encore sa typographie actuelle."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "couleurs",
				className: "ds-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "04 Couleurs" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "ds-row",
					children: COLORS.map((color) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "ds-swatch",
						style: { borderTop: `4px solid ${color.hex}` },
						children: [
							color.name,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: color.hex }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: color.role })
						]
					}, color.hex))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "grille",
				className: "ds-section",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "05 Grille et proportions" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Les pictogrammes vivent dans un cercle. Tailles prévues : 16, 24, 32, 48, 64 et 96." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "ds-row",
						style: { alignItems: "end" },
						children: ICON_SIZES.map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgentIcon, {
							id: "coordination",
							title: "Orchestration",
							size: value,
							status: "disponible"
						}, value))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "pictos",
				className: "ds-section",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "06 Pictogrammes" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Un dessin par spécialité, même trait, mêmes terminaisons. ",
						OPS.length,
						" agents au registre."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "fleet-grid",
						style: { gap },
						children: OPS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: item.id === selected ? "fleet-mark on" : "fleet-mark",
							onClick: () => setSelected(item.id),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgentIcon, {
								id: item.id,
								title: item.title,
								size,
								status,
								stroke
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.title })]
						}, item.id))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "composants",
				className: "ds-section",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "07 Composants" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "AgentIcon est le composant unique. Le motif est la spécialité. La couronne est l’état, lisible sans la couleur." }),
					agent && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "decision-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgentIcon, {
								id: agent.id,
								title: agent.title,
								size: 96,
								status,
								stroke
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: agent.title }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: agent.objective }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "feature-detail",
								children: agent.rules
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "capsule",
				className: "ds-section",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "08 Capsule AI + ME" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "ds-capsule",
						"aria-hidden": "true",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "AI" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rosace$1, { size: 42 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ME" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Le centre reste l’orchestration. Il ne se remplit pas." })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "cadran",
				className: "ds-section",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "09 Rosace et cadran" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Les douze métiers reprennent la référence, à l’encre noire sur fond blanc. La lecture Cognition ne relie que les capacités déjà dans le moteur. Rechercher et Créer restent grisés : l’un n’interroge aucune source externe, l’autre n’écrit pas seul." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "chain",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: reading === "metiers" ? "on" : "",
							onClick: () => setReading("metiers"),
							children: "Métiers"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: reading === "cognition" ? "on" : "",
							onClick: () => setReading("cognition"),
							children: "Cognition"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pact-dial",
						children: (reading === "metiers" ? [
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
							["memoire", "Mémoire"]
						] : COGNITION.map(([id, label]) => [id, label])).map((item, index) => {
							const angle = index / 12 * Math.PI * 2 - Math.PI / 2;
							const left = `${Math.round((50 + Math.cos(angle) * 38) * 10) / 10}%`;
							const top = `${Math.round((50 + Math.sin(angle) * 38) * 10) / 10}%`;
							const live = reading === "metiers" || COGNITION[index][2];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ds-node",
								style: {
									left,
									top,
									opacity: live ? 1 : .45
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgentIcon, {
									id: reading === "metiers" ? item[0] : "direction",
									title: String(item[1]),
									size: 56,
									status: live ? "disponible" : "non_implemente"
								})
							}, item[0]);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Douze domaines, un tous les 30 degrés. Cent quarante-quatre graduations. Les spécialités secondaires n’apparaissent qu’autour du domaine choisi." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrecisionDial, {
						domain: activeDomain,
						onDomain: (id) => setDomain(id),
						motion: motion && !reduced,
						links
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "agents",
				className: "ds-section",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "10 Agents et spécialités" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Le registre est celui du moteur. Un futur agent s’ajoute au même tableau, avec son pictogramme." }),
					layout === "liste" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "ds-list",
						children: OPS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgentIcon, {
								id: item.id,
								title: item.title,
								size: 24,
								status: "disponible"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.title }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: item.capability })
						] }, item.id))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "quiet-note",
						children: "La grille est au chapitre 06. Le cadran est au chapitre 09."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "chain",
						children: [
							"grille",
							"liste",
							"cadran"
						].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: layout === item ? "on" : "",
							onClick: () => setLayout(item),
							children: item
						}, item))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "etats",
				className: "ds-section",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "11 États" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Chaque état a une forme. Rien ne tourne pour simuler un travail qui n’a pas lieu." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "fleet-grid",
						children: STATUSES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: status === item ? "fleet-mark on" : "fleet-mark",
							onClick: () => setStatus(item),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgentIcon, {
								id: "budget",
								title: "Budget",
								size: 48,
								status: item
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.replaceAll("_", " ") })]
						}, item))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "liens",
				className: "ds-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "12 Connexions" }), agent && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					agent.title,
					" dépend de ",
					agent.dependsOn.length ? agent.dependsOn.join(", ") : "personne",
					"."
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "a11y",
				className: "ds-section",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "13 Accessibilité" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Chaque icône a un nom et un état. Le contraste de cette page peut passer au noir pur. Le mouvement réduit du système désactive l’essai du laboratoire." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "header-cta",
						onClick: () => setContrast((value) => !value),
						children: contrast ? "Contraste courant" : "Contraste renforcé"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "labo",
				className: "ds-section",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "14 Laboratoire" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "money-input",
						children: ["Taille", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: size,
							onChange: (event) => setSize(Number(event.target.value)),
							"aria-label": "Taille des pictogrammes",
							children: ICON_SIZES.map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value,
								children: [value, " px"]
							}, value))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "money-input",
						children: ["Trait", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "range",
							min: .8,
							max: 2,
							step: .05,
							value: stroke,
							onChange: (event) => setStroke(Number(event.target.value)),
							"aria-label": "Épaisseur des contours"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "money-input",
						children: ["Espacement", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "range",
							min: 8,
							max: 40,
							step: 1,
							value: gap,
							onChange: (event) => setGap(Number(event.target.value)),
							"aria-label": "Espacement"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "checkline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: links,
							onChange: (event) => setLinks(event.target.checked)
						}), " Connexions du cadran"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "checkline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: motion,
							onChange: (event) => setMotion(event.target.checked)
						}), " Essai de mouvement, laboratoire seulement"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "quiet-note",
						children: reduced ? "Mouvement réduit actif : l’essai reste immobile." : "Le mouvement du laboratoire ne représente pas l’activité d’un agent."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "inclusion",
				className: "ds-section",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Inclusion" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Le bouton Adapter est présent sur chaque écran. Il change la présentation, pas le dossier. Les phrases de communication sont des boutons égaux. Le cadran a déjà une liste en dessous." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Un regard simulé, un souffle simulé et le silence ne produisent ni choix ni signature. La commande oculaire réelle n’est pas branchée." })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "protection",
				className: "ds-section",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Cercle de protection" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Deux capsules, un espace commun, une sortie. Les identités restent." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BondStory, {})
				]
			})
		]
	});
}
function Rosace$1({ size }) {
	const colors = [
		"#61E9C8",
		"#50BFFF",
		"#B5A2FF",
		"#F68BC9"
	];
	const round = (value) => Math.round(value * 10) / 10;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		width: size,
		height: size,
		viewBox: "0 0 64 64",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "32",
				cy: "32",
				r: "30",
				fill: "none",
				stroke: "#111",
				strokeWidth: "0.8"
			}),
			Array.from({ length: 12 }, (_, index) => {
				const angle = index / 12 * Math.PI * 2;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: round(32 + Math.cos(angle) * 9),
					cy: round(32 + Math.sin(angle) * 9),
					r: "11",
					fill: "none",
					stroke: colors[index % 4],
					strokeWidth: "0.8"
				}, index);
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "32",
				cy: "32",
				r: "2",
				fill: "none",
				stroke: "#111",
				strokeWidth: "0.8"
			})
		]
	});
}
function PrecisionDial({ domain, onDomain, motion, links }) {
	const round = (value) => Math.round(value * 10) / 10;
	const ticks = Array.from({ length: 144 }, (_, index) => {
		const angle = index / 144 * Math.PI * 2 - Math.PI / 2;
		const major = index % 12 === 0;
		const inner = major ? 118 : 124;
		return {
			x1: round(160 + Math.cos(angle) * inner),
			y1: round(160 + Math.sin(angle) * inner),
			x2: round(160 + Math.cos(angle) * 132),
			y2: round(160 + Math.sin(angle) * 132),
			major
		};
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "ds-dial",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 320 320",
				role: "img",
				"aria-label": "Cadran blanc de précision",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						width: "320",
						height: "320",
						fill: "#fff"
					}),
					ticks.map((tick, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: tick.x1,
						y1: tick.y1,
						x2: tick.x2,
						y2: tick.y2,
						stroke: "#111",
						strokeWidth: tick.major ? 1 : .4
					}, index)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "160",
						cy: "160",
						r: "18",
						fill: "none",
						stroke: "#111",
						strokeWidth: "1"
					}),
					links && DOMAINS.filter((item) => item.id === domain.id).flatMap((item) => {
						const angle = DOMAINS.indexOf(item) / 12 * Math.PI * 2 - Math.PI / 2;
						return item.agents.map((agentId, agentIndex) => {
							const spread = (agentIndex - (item.agents.length - 1) / 2) * .35;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
								x1: round(160 + Math.cos(angle) * 92),
								y1: round(160 + Math.sin(angle) * 92),
								x2: round(160 + Math.cos(angle + spread) * 58),
								y2: round(160 + Math.sin(angle + spread) * 58),
								stroke: "#111",
								strokeWidth: "0.6",
								className: motion ? "ds-draw" : void 0
							}, agentId);
						});
					})
				]
			}),
			DOMAINS.map((item, index) => {
				const angle = index / 12 * Math.PI * 2 - Math.PI / 2;
				const left = `${round(50 + Math.cos(angle) * 29)}%`;
				const top = `${round(50 + Math.sin(angle) * 29)}%`;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "ds-node",
					style: {
						left,
						top
					},
					"aria-label": item.label,
					"aria-pressed": domain.id === item.id,
					onClick: () => onDomain(item.id),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgentIcon, {
						id: item.icon,
						title: item.label,
						size: 32,
						status: domain.id === item.id ? "mobilise" : "disponible"
					})
				}, item.id);
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "ds-satellites",
				children: domain.agents.map((id) => {
					const found = OPS.find((item) => item.id === id);
					return found ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgentIcon, {
						id,
						title: found.title,
						size: 32,
						status: "en_veille"
					}), found.title] }, id) : null;
				})
			})
		]
	});
}
function ManifestoView() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "manifesto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "section-kicker",
				children: "LE MONDE AIME®"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "À l’origine, nous étions déjà liés." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "manifesto-lead",
				children: "Une origine commune. Des milliards d’identités. Une infinité de connexions."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				className: "manifesto-line",
				viewBox: "0 0 800 40",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: "0",
						y1: "20",
						x2: "800",
						y2: "20",
						stroke: "#111",
						strokeWidth: "0.4"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "80",
						cy: "20",
						r: "3",
						fill: "none",
						stroke: "#111"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "400",
						cy: "20",
						r: "3",
						fill: "none",
						stroke: "#111"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "720",
						cy: "20",
						r: "3",
						fill: "none",
						stroke: "#111"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Avant les frontières, avant les institutions, avant les contrats, avant même que l’humanité ne donne un nom à ses unions, nous partagions déjà une histoire commune." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Une origine africaine. Une mémoire collective. Une humanité profondément reliée." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Nous avons inventé les contrats pour organiser nos liens. Les institutions pour protéger nos droits. Les entreprises pour construire ensemble. Les associations pour défendre des convictions communes." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Et si nous utilisions aujourd’hui l’intelligence artificielle pour préserver ce qui nous relie depuis toujours ?" })
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "manifesto-source",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "section-kicker",
						children: "CONNAISSANCE SCIENTIFIQUE"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: ORIGIN.science.title }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: ORIGIN.science.statement }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: ORIGIN.science.url,
						children: ORIGIN.science.citation
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Why, { item: CLAIMS[0] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: ORIGIN.vocabulary.title }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: ORIGIN.vocabulary.statement })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "section-kicker",
					children: "RÉCIT"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: ORIGIN.story.title }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: ORIGIN.story.statement })
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Construire ensemble. Rester libre." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Nous croyons que chacun doit pouvoir s’engager sans se perdre, contribuer sans être exploité, aimer sans renoncer à ses droits et entreprendre sans compromettre son avenir." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Nous croyons qu’un engagement devrait protéger toutes les personnes qui le composent, y compris les plus vulnérables et les générations futures." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Nous croyons également qu’une relation peut prendre fin sans que tout ce qui a été construit ensemble doive disparaître." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Perdre la parole, la mobilité ou la possibilité d’écrire ne retire pas la capacité de comprendre, d’aimer et de décider. Le silence n’est pas un accord." })
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "La confiance par la protection réciproque" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "LE MONDE AIME souhaite créer un environnement dans lequel chaque membre connaît ses droits, comprend ses engagements et conserve sa liberté de décision." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Un environnement où les contributions sont reconnues, les responsabilités explicites, les engagements compréhensibles et les conséquences anticipées." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Où la technologie permet de prévenir les injustices, de révéler les déséquilibres et de proposer des solutions avant que les difficultés ne deviennent des ruptures." })
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Une intelligence au service du lien" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Une architecture pour organiser. Une intelligence pour anticiper. Une mémoire pour transmettre. Un ensemble pour construire." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Le mariage est la première application. L’architecture pourra plus tard accueillir des familles, des associations, des indépendants, des entreprises. Elle ne le fait pas encore." })
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "manifesto-end",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "La protection rend possible la confiance." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "La confiance rend possible la liberté." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "La liberté rend possible l’engagement." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "L’engagement rend possible l’avenir." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "LE MONDE AIME®" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Libres de nous unir. Protégés pour construire." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "feature-detail",
						children: "Association LE MONDE AIME. Fondateur et président : Matthieu Lecointre. lemondeaime.com. Ce manifeste n’est pas un contrat."
					})
				]
			})
		]
	});
}
var SCENARIOS = [
	"budget",
	"prestataire",
	"separation",
	"partenariat",
	"revenus",
	"logement",
	"enfants",
	"transmission",
	"ressource",
	"annulation"
];
function PactView({ wedding }) {
	const [id, setId] = (0, import_react.useState)(PRINCIPLES[0].id);
	const [detail, setDetail] = (0, import_react.useState)(false);
	const [violence, setViolence] = (0, import_react.useState)(false);
	const [scenario, setScenario] = (0, import_react.useState)("budget");
	const [bond, setBond] = (0, import_react.useState)(() => blankBond("partenariat", "Projet commun fictif entre deux ateliers.", [{
		id: "atelier-nord",
		name: "Atelier Nord"
	}, {
		id: "atelier-sud",
		name: "Atelier Sud"
	}], true));
	const [doc, setDoc] = (0, import_react.useState)(() => draftOf("partenariat", ["Atelier Nord", "Atelier Sud"]));
	const [blocked, setBlocked] = (0, import_react.useState)("");
	const principle = PRINCIPLES.find((item) => item.id === id) ?? PRINCIPLES[0];
	const forecast = foresee(wedding, scenario, { violence });
	const score = completeness(doc);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "manifesto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "section-kicker",
				children: "PACTE AIME®"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Treize principes, un cadran blanc." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Charte éthique, préparation contractuelle et droits déjà publiés restent trois choses différentes. Rien ici n’est signé." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pact-dial",
				children: PRINCIPLES.map((item, index) => {
					const angle = index / PRINCIPLES.length * Math.PI * 2 - Math.PI / 2;
					const left = `${Math.round((50 + Math.cos(angle) * 38) * 10) / 10}%`;
					const top = `${Math.round((50 + Math.sin(angle) * 38) * 10) / 10}%`;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "ds-node",
						style: {
							left,
							top
						},
						"aria-pressed": item.id === id,
						"aria-label": item.title,
						onClick: () => setId(item.id),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgentIcon, {
							id: item.agent,
							title: item.title,
							size: 48,
							status: item.id === id ? "mobilise" : "disponible"
						})
					}, item.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "decision-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "section-kicker",
						children: [
							principle.n,
							" · ",
							principle.level
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: principle.title }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: principle.definition }),
					detail && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Objectif : ", principle.aim] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Droits : ", principle.rights] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Responsabilités : ", principle.duties] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Exemple : ", principle.example] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Risque : ", principle.risks] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Protection : ", principle.protection] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Démarche : ", principle.steps] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Agent : ",
							principle.agent,
							". Il ne juge personne."
						] })
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "feature-detail",
						children: principle.source
					}),
					principle.url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: principle.url,
						children: "Source"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "inline-action",
						onClick: () => setDetail((value) => !value),
						children: detail ? "Lecture simple" : "Lecture détaillée"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Prévention" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"Hypothèse, pas certitude. ",
					forecast.now,
					" ",
					forecast.event,
					" ",
					forecast.consequences
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "chain",
					children: SCENARIOS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: scenario === item ? "on" : "",
						onClick: () => setScenario(item),
						children: item
					}, item))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "checkline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: violence,
						onChange: (event) => setViolence(event.target.checked)
					}), "Une contrainte est indiquée. Aucune médiation ne sera proposée."]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Manques : ", forecast.missing.join(" ") || "aucun manque supplémentaire sur ce scénario."] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Suites : ", forecast.solutions.join(" ")] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Humain : ", forecast.human.join(" ")] })
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Deux capsules" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Le mariage entre entreprises est une image. Atelier Nord et Atelier Sud sont fictifs. Chacun garde son nom." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BondStory, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					bond.object,
					" ",
					bond.ended ? "Lien terminé dans l’outil." : "Lien ouvert, non signé.",
					" ",
					bond.participants.map((item) => item.name).join(" · ")
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "header-cta",
					onClick: () => setBond(endBond(bond)),
					children: "Terminer ce lien fictif"
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Mes engagements" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					doc.template,
					", version ",
					doc.version,
					", statut ",
					doc.status,
					". Complétude ",
					score.done,
					"/",
					score.total,
					". ",
					score.missing.length ? `Manque : ${score.missing.join(", ")}.` : "Champs suivis remplis."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "money-input",
					children: ["Objet", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						"aria-label": "Objet du document",
						value: doc.object,
						onChange: (event) => setDoc({
							...doc,
							object: event.target.value
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "chain",
					children: TEMPLATES.map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setDoc(draftOf(key, ["Atelier Nord", "Atelier Sud"]));
							setBlocked("");
						},
						children: label
					}, key))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "inline-action",
					onClick: () => setDoc(revise(doc, "La durée reste à écrire. Rien n’est envoyé.")),
					children: "Nouvelle version"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "inline-action",
					onClick: () => {
						const result = acceptDraft(doc);
						setDoc(result.doc);
						setBlocked(result.blocked ?? "");
					},
					children: "Accepter dans l’outil"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "inline-action",
					onClick: () => setBlocked(officialStatus("signe").reason),
					children: "Marquer signé"
				}),
				blocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: blocked }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: explainChange(doc) })
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Gouvernance" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: supervisionText(wedding) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "feature-detail",
					children: "Matthieu Lecointre coordonne les accès initiaux. La présidence ne lit pas les consultations ni les notes privées. Une délégation, si elle existe un jour, devra être explicite et révocable."
				})
			] })
		]
	});
}
var NAV = [
	{
		to: "/",
		label: "Projet"
	},
	{
		to: "/budget",
		label: "Budget"
	},
	{
		to: "/organisation",
		label: "Organisation"
	},
	{
		to: "/prestataires",
		label: "Prestataires"
	},
	{
		to: "/finances",
		label: "Finances"
	},
	{
		to: "/decisions",
		label: "Décisions"
	},
	{
		to: "/memoire",
		label: "Mémoire"
	},
	{
		to: "/equipe",
		label: "Équipe AIME"
	},
	{
		to: "/vie-civile",
		label: "Vie civile"
	}
];
var photos = [
	"/images/provence-gallery-main.jpg",
	"/images/provence-ceremony.jpg",
	"/images/provence-garden.jpg",
	"/images/provence-reception.png"
];
function Frame({ view }) {
	const library = useWedding((s) => s.library);
	const hydrate = useWedding((s) => s.hydrate);
	const setActive = useWedding((s) => s.setActive);
	const setConsent = useWedding((s) => s.setConsent);
	const patch = useWedding((s) => s.patch);
	const patchSilent = useWedding((s) => s.patchSilent);
	const applyHypothesis = useWedding((s) => s.applyHypothesis);
	const addCreation = useWedding((s) => s.addCreation);
	const createScenario = useWedding((s) => s.createScenario);
	const resetDemo = useWedding((s) => s.resetDemo);
	const restore = useWedding((s) => s.restore);
	const wedding = activeWedding(library);
	const [panel, setPanel] = (0, import_react.useState)(null);
	const [intent, setIntent] = (0, import_react.useState)("");
	const [sim, setSim] = (0, import_react.useState)(null);
	const [toast, setToast] = (0, import_react.useState)("");
	const [photo, setPhoto] = (0, import_react.useState)(null);
	const [actor, setActor] = (0, import_react.useState)("maries");
	const [beat, setBeat] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		hydrate();
	}, [hydrate]);
	(0, import_react.useEffect)(() => {
		if (!toast) return;
		const id = window.setTimeout(() => setToast(""), 2800);
		return () => window.clearTimeout(id);
	}, [toast]);
	(0, import_react.useEffect)(() => {
		if (photo === null) return;
		const onKey = (event) => {
			if (event.key === "Escape") setPhoto(null);
			if (event.key === "ArrowRight") setPhoto((i) => i === null ? 0 : (i + 1) % photos.length);
			if (event.key === "ArrowLeft") setPhoto((i) => i === null ? 0 : (i + photos.length - 1) % photos.length);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [photo]);
	function onIntent(event) {
		event.preventDefault();
		const parsed = parseIntent(intent, wedding);
		if (parsed.kind === "simulate") {
			setSim(simulate(wedding, parsed.hypothesis, parsed.label));
			setBeat(0);
			setPanel("plus");
			return;
		}
		if (parsed.kind === "create") {
			setIntent(parsed.theme);
			setPanel("ai");
			setToast("Intention créative prête dans Équipe AIME. Rien n’a été envoyé.");
			return;
		}
		setPanel("ai");
	}
	const report = assess(wedding);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "aime-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "skip-link",
				href: "#contenu",
				children: "Aller au contenu"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "site-header",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						className: "wordmark",
						to: "/",
						"aria-label": "AIME, accueil",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "wordmark-script",
							children: "a."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "wordmark-name",
							children: ["AIME", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "UNION" })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "site-nav",
						"aria-label": "Navigation du projet",
						children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: item.to,
							className: "site-nav-link",
							activeProps: { className: "site-nav-link selected" },
							activeOptions: { exact: true },
							children: item.label
						}, item.to))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "header-actions",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							className: "wedding-switch",
							"aria-label": "Union ouverte",
							value: library.activeId,
							onChange: (e) => setActive(e.target.value),
							children: library.weddings.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: item.id,
								children: item.title
							}, item.id))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "header-reset",
							type: "button",
							onClick: () => {
								resetDemo();
								setSim(null);
								setToast("Exemple restauré");
							},
							children: "Réinitialiser l’exemple"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "contenu",
				className: "main-content",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "eyebrow-row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: eyebrow(view) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "eyebrow-rule" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "save-indicator",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), " Enregistré sur cet appareil"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "capsule",
						"aria-label": "Capsule AIME",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "capsule-bar",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										className: "capsule-end",
										type: "button",
										"aria-expanded": panel === "ai",
										onClick: () => setPanel(panel === "ai" ? null : "ai"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "capsule-sig",
											children: "AI"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Spécialistes" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										className: "capsule-plus",
										type: "button",
										"aria-label": "Orchestration",
										"aria-expanded": panel === "plus",
										onClick: () => setPanel(panel === "plus" ? null : "plus"),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rosace, {})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										className: "capsule-end right",
										type: "button",
										"aria-expanded": panel === "me",
										onClick: () => setPanel(panel === "me" ? null : "me"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "capsule-sig",
											children: "ME"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Mémoire" })]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								className: "capsule-field",
								onSubmit: onIntent,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									"aria-label": "Intention",
									value: intent,
									onChange: (e) => setIntent(e.target.value),
									placeholder: "Exprimez une intention — inviter, réduire, imaginer, décaler…"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "header-cta",
									type: "submit",
									children: "Relier"
								})]
							}),
							panel === "ai" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "capsule-panel capsule-grid",
								children: [Object.keys(report.specialists).map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "section-kicker",
										children: id
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										style: {
											fontSize: 18,
											fontWeight: 500,
											margin: "6px 0"
										},
										children: report.specialists[id].finding
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "quiet-note",
										style: { display: "block" },
										children: report.specialists[id].evidence
									})
								] }, id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "quiet-note",
									children: ["La flotte est déjà en place. Priorité : ", report.alerts[0]?.next ?? "Aucune action urgente."]
								})]
							}),
							panel === "me" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "capsule-panel",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										style: {
											fontWeight: 500,
											marginTop: 0
										},
										children: wedding.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										wedding.dateLabel,
										" · ",
										wedding.place,
										" · ",
										wedding.guestsTarget,
										" invités"
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "quiet-note",
										style: { display: "block" },
										children: wedding.vision
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										className: "subtle-link",
										to: "/memoire",
										children: "Ouvrir la mémoire"
									})
								]
							}),
							panel === "plus" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "capsule-panel",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "section-title-row",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "section-kicker",
										children: "ORCHESTRATION"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										style: { marginTop: 6 },
										children: sim ? sim.label : "En attente d’une intention"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										className: "subtle-link",
										to: "/cadran",
										children: "Voir dans le cadran"
									})]
								}), sim ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "sim-metrics",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Repas" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [
												sim.before.meals,
												" → ",
												sim.after.meals
											] })] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Traiteur" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [
												euro(sim.before.catering),
												" → ",
												euro(sim.after.catering)
											] })] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Places" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [
												sim.before.seats,
												" → ",
												sim.after.seats
											] })] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Marge" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [
												euro(sim.before.margin),
												" → ",
												euro(sim.after.margin)
											] })] })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: cooperate(wedding, sim.draft, eventOf(sim.hypothesis.type)).headline }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "chain",
										children: sim.chain.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "on",
											children: DOMAIN_LABEL[id]
										}, id))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Replay, {
										beats: [
											...sim.chain.map((id) => `Domaine relié : ${DOMAIN_LABEL[id]}`),
											...sim.assumptions.map((line) => `Hypothèse : ${line}`),
											...sim.missing.map((line) => `Manque : ${line}`),
											...sim.solutions.map((solution) => `Conséquence : ${solution.title}`)
										],
										beat,
										onBeat: setBeat
									}),
									sim.assumptions.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "quiet-note",
										style: { display: "block" },
										children: ["Hypothèse · ", line]
									}, line)),
									sim.missing.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "quiet-note",
										style: { display: "block" },
										children: ["Donnée manquante · ", line]
									}, line)),
									sim.solutions.map((solution) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: "solution",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: solution.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
												solution.summary,
												" ",
												solution.humanNote,
												". ",
												solution.preference,
												"."
											] })] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: solution.costDelta === 0 ? "Coût inchangé" : euro(solution.costDelta) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "quiet-note",
												children: solution.timeNote
											})
										]
									}, solution.id)),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "capsule-field",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												className: "header-cta",
												type: "button",
												onClick: () => {
													applyHypothesis(sim.hypothesis, sim.label);
													setToast("Simulation retenue dans cette union. Aucun tiers n’a été contacté.");
													setSim(null);
												},
												children: "Retenir"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												className: "modal-secondary",
												type: "button",
												onClick: () => setSim(null),
												children: "Abandonner"
											}),
											sim.hypothesis.type === "guests" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "quiet-note",
												children: ["Ajuster", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													"aria-label": "Nombre d’invités simulé",
													type: "number",
													defaultValue: sim.hypothesis.value,
													onBlur: (event) => {
														const value = Math.max(0, Number(event.target.value) || 0);
														setSim(simulate(wedding, {
															type: "guests",
															value
														}));
													}
												}, sim.hypothesis.value)]
											})
										]
									})
								] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "quiet-note",
									children: "Essayez « Nous souhaitons inviter 20 personnes supplémentaires » ou « Comment réduire notre budget de 3 000 € ? »."
								})]
							})
						]
					}),
					view === "projet" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectView, {
						wedding,
						onPhoto: setPhoto
					}),
					view === "budget" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BudgetView, {
						wedding,
						onExpense: (id, key, value) => patch((current) => ({
							...current,
							expenses: current.expenses.map((e) => e.id === id ? {
								...e,
								[key]: value
							} : e)
						}), "Poste budgétaire ajusté")
					}),
					view === "organisation" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrganisationView, {
						wedding,
						onToggle: (id) => patch((current) => ({
							...current,
							tasks: current.tasks.map((t) => t.id === id ? {
								...t,
								done: !t.done
							} : t)
						}), "Tâche mise à jour")
					}),
					view === "prestataires" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VendorsView, {
						wedding,
						onReply: (id, reply) => {
							const vendor = wedding.vendors.find((item) => item.id === id);
							patch((current) => replyToVendor(current, id, reply), reply === "acceptée" ? `Participation acceptée · ${vendor?.role ?? "prestataire"}` : `Participation refusée · ${vendor?.role ?? "prestataire"}`);
						}
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MissionBoard, {
						wedding,
						actor,
						onActor: setActor,
						onChange: patch,
						onNote: setToast
					})] }),
					view === "finances" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FinancesView, {
						wedding,
						actor,
						onActor: setActor,
						onChange: patch,
						onNote: setToast
					}),
					view === "decisions" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DecisionsView, {
						wedding,
						onValidate: (id) => patch((current) => ({
							...current,
							decisions: current.decisions.map((d) => d.id === id ? {
								...d,
								status: "Validée",
								date: "Aujourd’hui"
							} : d)
						}), "Décision validée"),
						onAdd: (title) => patch((current) => ({
							...current,
							decisions: [{
								id: `d-${Date.now()}`,
								title,
								category: "À classer",
								date: "À décider",
								status: "À trancher",
								context: "Contexte à compléter.",
								options: "À compléter"
							}, ...current.decisions]
						}), "Décision ajoutée")
					}),
					view === "memoire" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MemoryView, {
						wedding,
						library,
						onField: (partial, reason) => {
							if (typeof partial.guestsTarget === "number" && Object.keys(partial).length === 1) {
								applyHypothesis({
									type: "guests",
									value: partial.guestsTarget
								}, reason);
								return;
							}
							patch((current) => ({
								...current,
								...partial
							}), reason);
						},
						onRestore: restore,
						onScenario: createScenario
					}),
					view === "equipe" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TeamView, {
						wedding,
						consent: library.consent,
						onConsent: setConsent,
						onKeep: addCreation
					}),
					view === "civile" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CivilView, {
						wedding,
						onShared: patch,
						onPrivate: patchSilent
					}),
					view === "design" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DesignSystemView, {}),
					view === "manifeste" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ManifestoView, {}),
					view === "pacte" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PactView, { wedding }),
					view === "confiance" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfianceView, {}),
					view === "inclusion" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InclusionView, {}),
					view === "cadran" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dial, {
						wedding,
						sim
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
						className: "site-footer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"AIME ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "·" }),
							" Libres de nous unir. Protégés pour construire."
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Démonstration locale · ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/accessibilite-inclusion",
								children: "Accessibilité"
							}),
							" · ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/manifeste",
								children: "Manifeste"
							}),
							" · ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/pacte",
								children: "Pacte"
							}),
							" · ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/confiance",
								children: "Confiance"
							}),
							" · ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/design-system",
								children: "Design system"
							})
						] })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccessButton, {}),
			toast && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "toast",
				role: "status",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 16 }),
					toast,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Fermer",
						onClick: () => setToast(""),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 })
					})
				]
			}),
			photo !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lightbox",
				role: "dialog",
				"aria-modal": "true",
				"aria-label": "Photo",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "lightbox-close",
					type: "button",
					onClick: () => setPhoto(null),
					"aria-label": "Fermer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: photos[photo],
					alt: ""
				})]
			})
		]
	});
}
function Replay({ beats, beat, onBeat }) {
	if (!beats.length) return null;
	const index = Math.min(beat, beats.length - 1);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: beats[index] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "chain",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => onBeat(0),
					children: "Rejouer"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => onBeat(Math.max(0, index - 1)),
					children: "Reculer"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => onBeat(Math.min(beats.length - 1, index + 1)),
					children: "Avancer"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "quiet-note",
			children: [
				"Étape ",
				index + 1,
				" sur ",
				beats.length,
				". Le film relit le calcul déjà fait."
			]
		})
	] });
}
function eventOf(type) {
	if (type === "guests") return "invites";
	if (type === "budget") return "budget";
	if (type === "delay") return "date";
	if (type === "vendor") return "refus";
	return "imprevu";
}
function eyebrow(view) {
	if (view === "budget") return "Les chiffres du projet";
	if (view === "organisation") return "Le plan relié";
	if (view === "prestataires") return "Les participations suggérées";
	if (view === "finances") return "Les flux, séparés";
	if (view === "decisions") return "Le journal des choix";
	if (view === "memoire") return "La mémoire de l’union";
	if (view === "equipe") return "La flotte déjà en place";
	if (view === "cadran") return "Lecture circulaire";
	if (view === "civile") return "Le dossier préparatoire";
	if (view === "design") return "Le système de signes";
	if (view === "manifeste") return "Le texte fondateur";
	if (view === "pacte") return "Les treize principes";
	if (view === "confiance") return "Ce qui est établi, et ce qui ne l’est pas";
	if (view === "inclusion") return "Exprimer sa volonté";
	return "Le projet en un regard";
}
function Rosace() {
	const colors = [
		"#7ec8c3",
		"#7eb6e6",
		"#b7a6e3",
		"#e3a8c4"
	];
	const round = (value) => Math.round(value * 100) / 100;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 80 80",
		"aria-hidden": "true",
		children: [Array.from({ length: 12 }, (_, i) => {
			const angle = i / 12 * Math.PI * 2;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: round(40 + Math.cos(angle) * 12),
				cy: round(40 + Math.sin(angle) * 12),
				r: "14",
				fill: "none",
				stroke: colors[i % 4],
				strokeWidth: "0.7"
			}, i);
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M40 28 v24 M28 40 h24",
			stroke: "#101010",
			strokeWidth: "1.2"
		})]
	});
}
export { Frame as t };
