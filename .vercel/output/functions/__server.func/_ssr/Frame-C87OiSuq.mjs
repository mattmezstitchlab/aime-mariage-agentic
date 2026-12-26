import { r as __toESM } from "../_runtime.mjs";
import { f as useRouterState, qt as require_react, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as Check, c as Play, d as Music, f as MapPin, g as ChevronRight, h as FileText, i as Truck, l as PiggyBank, m as LayoutGrid, n as Wallet, o as Store, p as Mail, r as Users, s as Shield, t as X, u as Pause, v as Camera, y as CalendarDays } from "../_libs/lucide-react.mjs";
import { t as create } from "../_libs/zustand.mjs";
import { a as assess, c as genesis, d as parseIntent, f as parseLibrary, g as withMemory, h as weddingFromScenario, i as applyHypothesis, l as mayInvokeModel, m as simulate, n as DOMAIN_IDS, o as deterministicCreation, p as serializeLibrary, r as DOMAIN_LABEL, s as euro, t as CREATIVE_KINDS, u as minuteOf } from "./engine-BQQOo7AD.mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { a as string, i as object, n as literal } from "../_libs/zod.mjs";
// node_modules/.nitro/vite/services/ssr/assets/Frame-C87OiSuq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
				critical: true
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
				critical: false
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
		journal: [],
		calcLog: [],
		lastEffect: null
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
var KEY = "aime-mariage-v2";
function persist(library) {
	try {
		localStorage.setItem(KEY, JSON.stringify(library));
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
			const raw = localStorage.getItem(KEY);
			if (!raw) {
				set({ hydrated: true });
				return;
			}
			const parsed = parseLibrary(raw);
			if (parsed.ok) set({
				library: {
					...parsed.library,
					consent: get().library.consent && parsed.library.consent
				},
				hydrated: true
			});
			else set({ hydrated: true });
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
		created.title = "Nouveau mariage";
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
var Input = object({
	consent: literal(true),
	kind: string().trim().min(1).max(40),
	brief: string().trim().min(1).max(1600),
	context: string().max(1600)
});
var composeCreation = createServerFn({ method: "POST" }).validator((input) => Input.parse(input)).handler(createSsrRpc("56247c8b809d8d0368924e2327101b7fa2a3e24959f05d36ed289beb90a0110d"));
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
					})
				]
			})]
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
					children: "CRÉER UN AUTRE MARIAGE"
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
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Équipe AIME" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Quatre coordinateurs déterministes. L’écriture générative est facultative, jamais automatique." })] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "feature-grid",
			children: Object.keys(report.specialists).map((id) => {
				const agent = report.specialists[id];
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "feature-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: id }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: agent.finding }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "feature-detail",
							children: agent.evidence
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "feature-detail",
							children: agent.suggestion
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "feature-detail",
							children: ["Entrées : ", agent.inputs]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "feature-detail",
							children: ["Sorties : ", agent.outputs]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "feature-detail",
							children: ["Dépendances : ", agent.domains.map((d) => DOMAIN_LABEL[d]).join(", ")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "feature-detail",
							children: ["Permissions : ", agent.permissions]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "feature-detail",
							children: ["Limites : ", agent.limits]
						})
					]
				}, id);
			})
		}),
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
	const applyHypothesis = useWedding((s) => s.applyHypothesis);
	const addCreation = useWedding((s) => s.addCreation);
	const createScenario = useWedding((s) => s.createScenario);
	const resetDemo = useWedding((s) => s.resetDemo);
	const restore = useWedding((s) => s.restore);
	const wedding = activeWedding(library);
	const path = useRouterState({ select: (s) => s.location.pathname });
	const [panel, setPanel] = (0, import_react.useState)(null);
	const [intent, setIntent] = (0, import_react.useState)("");
	const [sim, setSim] = (0, import_react.useState)(null);
	const [toast, setToast] = (0, import_react.useState)("");
	const [photo, setPhoto] = (0, import_react.useState)(null);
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
							children: ["AIME", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "MARIAGE" })]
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
							"aria-label": "Mariage ouvert",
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
									children: ["Priorité : ", report.alerts[0]?.next ?? "Aucune action urgente."]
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
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "chain",
										children: sim.chain.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "on",
											children: DOMAIN_LABEL[id]
										}, id))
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
													setToast("Simulation retenue dans ce mariage. Aucun tiers n’a été contacté.");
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
					view === "cadran" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dial, {
						wedding,
						sim
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
						className: "site-footer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"AIME ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "·" }),
							" Une capsule, le mariage entier."
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Démonstration locale · ",
							path === "/" ? "Projet" : "Mémoire de cet appareil",
							" · visuels d’inspiration, droits à confirmer"
						] })]
					})
				]
			}),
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
function eyebrow(view) {
	if (view === "budget") return "Les chiffres du projet";
	if (view === "organisation") return "Le plan relié";
	if (view === "decisions") return "Le journal des choix";
	if (view === "memoire") return "La mémoire du mariage";
	if (view === "equipe") return "Les quatre regards";
	if (view === "cadran") return "Lecture circulaire";
	return "Le projet en un regard";
}
function Rosace() {
	const colors = [
		"#7ec8c3",
		"#7eb6e6",
		"#b7a6e3",
		"#e3a8c4"
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 80 80",
		"aria-hidden": "true",
		children: [Array.from({ length: 12 }, (_, i) => {
			const angle = i / 12 * Math.PI * 2;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: 40 + Math.cos(angle) * 12,
				cy: 40 + Math.sin(angle) * 12,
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
