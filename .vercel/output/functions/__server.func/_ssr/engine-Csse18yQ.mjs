// node_modules/.nitro/vite/services/ssr/assets/engine-Csse18yQ.js
var DOMAIN_IDS = [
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
	"securite"
];
var SPECIALIST_IDS = [
	"Budget",
	"Planning",
	"Décisions",
	"Mémoire"
];
var PERMISSIONS = "On nomme une personne. Le rôle ne lui écrit pas, ne signe pas et ne paie pas.";
var LIMITS = "Un poste vacant n’est pas un prestataire. Le pourvoir ne crée ni contrat, ni message, ni paiement.";
var CATALOG = [
	{
		id: "presidence",
		title: "Présidence",
		bench: "bureau",
		specialist: "Mémoire",
		domains: ["souvenirs", "securite"],
		mandate: "Vision, arbitrages finaux, ton du mariage.",
		fallback: "Camille & Gabriel"
	},
	{
		id: "secretariat",
		title: "Secrétariat",
		bench: "bureau",
		specialist: "Décisions",
		domains: ["messages"],
		mandate: "Décisions, comptes rendus, faire-part.",
		fallback: ""
	},
	{
		id: "tresorerie",
		title: "Trésorerie",
		bench: "bureau",
		specialist: "Budget",
		domains: ["budget", "cagnotte"],
		mandate: "Enveloppe, engagements, reste à payer.",
		fallback: "Camille"
	},
	{
		id: "coordination",
		title: "Coordination",
		bench: "bureau",
		specialist: "Planning",
		domains: ["calendrier", "logistique"],
		mandate: "Calendrier, jour J, enchaînements.",
		fallback: "Gabriel"
	},
	{
		id: "invites",
		title: "Invités",
		bench: "commission",
		specialist: "Mémoire",
		domains: ["invites"],
		mandate: "Liste, RSVP, régimes, jauge.",
		fallback: ""
	},
	{
		id: "ceremonie",
		title: "Cérémonie",
		bench: "commission",
		specialist: "Planning",
		domains: ["calendrier"],
		mandate: "Rite, horaire, repli météo.",
		fallback: "Gabriel"
	},
	{
		id: "reception",
		title: "Réception",
		bench: "commission",
		specialist: "Budget",
		domains: ["prestataires", "budget"],
		mandate: "Repas, boissons, prestataire.",
		fallback: ""
	},
	{
		id: "tables",
		title: "Placement",
		bench: "commission",
		specialist: "Planning",
		domains: ["tables"],
		mandate: "Tables, places, plan de salle.",
		fallback: ""
	},
	{
		id: "decoration",
		title: "Décoration",
		bench: "commission",
		specialist: "Planning",
		domains: ["prestataires"],
		mandate: "Fleurs, scénographie, palette.",
		fallback: ""
	},
	{
		id: "musique",
		title: "Musique",
		bench: "commission",
		specialist: "Planning",
		domains: ["musique"],
		mandate: "Cérémonie, dîner, danse.",
		fallback: "Gabriel"
	},
	{
		id: "communication",
		title: "Communication",
		bench: "commission",
		specialist: "Décisions",
		domains: ["messages"],
		mandate: "Faire-part, infos pratiques, site.",
		fallback: ""
	},
	{
		id: "logistique",
		title: "Logistique",
		bench: "commission",
		specialist: "Planning",
		domains: ["logistique"],
		mandate: "Transports, hébergements, accès.",
		fallback: ""
	},
	{
		id: "souvenirs",
		title: "Souvenirs",
		bench: "commission",
		specialist: "Mémoire",
		domains: ["souvenirs"],
		mandate: "Photos, livre, ce qu’on garde.",
		fallback: ""
	},
	{
		id: "imprevus",
		title: "Vigilance",
		bench: "commission",
		specialist: "Mémoire",
		domains: ["securite"],
		mandate: "Plan B, accessibilité, imprévus.",
		fallback: "Camille"
	},
	{
		id: "contrats",
		title: "Engagements",
		bench: "commission",
		specialist: "Décisions",
		domains: ["contrats"],
		mandate: "Relire les contrats. Ne pas les envoyer.",
		fallback: ""
	},
	{
		id: "cagnotte",
		title: "Cagnotte",
		bench: "commission",
		specialist: "Budget",
		domains: ["cagnotte"],
		mandate: "Objectif et montant déjà indiqué.",
		fallback: ""
	}
];
function roleSeats(w, alerts = []) {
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
			limits: LIMITS
		};
	});
}
var euro = (n) => new Intl.NumberFormat("fr-FR", {
	style: "currency",
	currency: "EUR",
	maximumFractionDigits: 0
}).format(Math.round(n));
var DOMAIN_LABEL = {
	calendrier: "Calendrier",
	invites: "Invités et RSVP",
	tables: "Tables et placement",
	budget: "Budget",
	cagnotte: "Cagnotte",
	prestataires: "Prestataires",
	contrats: "Contrats",
	logistique: "Logistique",
	musique: "Musique et animations",
	messages: "Messages",
	souvenirs: "Souvenirs",
	securite: "Sécurité et imprévus"
};
/** Directed links. Cycles are allowed in the declaration and stopped by the visited set. */
var DEPS = {
	calendrier: [
		"logistique",
		"prestataires",
		"musique",
		"securite"
	],
	invites: [
		"tables",
		"budget",
		"prestataires",
		"messages",
		"logistique"
	],
	tables: ["logistique", "budget"],
	budget: [
		"contrats",
		"cagnotte",
		"prestataires"
	],
	cagnotte: ["budget"],
	prestataires: [
		"contrats",
		"calendrier",
		"budget",
		"musique"
	],
	contrats: ["budget", "prestataires"],
	logistique: ["calendrier", "securite"],
	musique: ["calendrier"],
	messages: ["invites"],
	souvenirs: ["messages"],
	securite: ["logistique", "calendrier"]
};
var SPECIALIST_DOMAINS = {
	Budget: [
		"budget",
		"cagnotte",
		"contrats"
	],
	Planning: [
		"calendrier",
		"logistique",
		"prestataires",
		"musique",
		"tables"
	],
	Décisions: ["messages", "contrats"],
	Mémoire: [
		"souvenirs",
		"securite",
		"invites"
	]
};
var SPECIALIST_META = {
	Budget: {
		inputs: "Enveloppe, postes prévus / engagés / payés, cagnotte, contrats signés.",
		outputs: "Marge, reste à payer, écart, pistes de réduction sans toucher au signé.",
		permissions: "Lecture seule. Aucun paiement, aucun engagement.",
		limits: "N’invente pas de devis. Les coûts au couvert sont des hypothèses visibles."
	},
	Planning: {
		inputs: "Tâches, horaire du jour J, prestataires et leurs créneaux, logistique.",
		outputs: "Échéances, collisions horaires, prestataires manquants ou indisponibles.",
		permissions: "Peut proposer un décalage. Ne contacte personne.",
		limits: "Les heures sont celles saisies. Pas de météo live."
	},
	Décisions: {
		inputs: "Journal des décisions, options, messages encore en brouillon, contrats non signés.",
		outputs: "Choix bloquants et prochaine validation humaine.",
		permissions: "Ne marque une décision validée que si une personne le confirme.",
		limits: "Ne tranche pas à la place des mariés."
	},
	Mémoire: {
		inputs: "Vision, accessibilité, thème, souvenirs, risques notés, plan B.",
		outputs: "Contradictions avec la vision et oublis de repli.",
		permissions: "Conserve l’historique. N’efface pas une préférence sans confirmation.",
		limits: "Ne devine pas une histoire qui n’est pas écrite."
	}
};
function minuteOf(time) {
	const [h, m] = time.split(":").map((x) => Number(x));
	if (!Number.isFinite(h) || !Number.isFinite(m)) return 0;
	return (h % 24 + 24) % 24 * 60 + (m % 60 + 60) % 60;
}
function formatMinute(total) {
	const wrapped = (total % 1440 + 1440) % 1440;
	const h = Math.floor(wrapped / 60);
	const m = wrapped % 60;
	return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}
function closeDeps(seeds) {
	const seen = /* @__PURE__ */ new Set();
	const queue = [...seeds];
	while (queue.length) {
		const current = queue.shift();
		if (!current || seen.has(current)) continue;
		seen.add(current);
		for (const next of DEPS[current] ?? []) if (!seen.has(next)) queue.push(next);
	}
	return DOMAIN_IDS.filter((id) => seen.has(id));
}
var sum = (values) => values.reduce((a, b) => a + b, 0);
function assess(w, today = /* @__PURE__ */ new Date()) {
	const planned = sum(w.expenses.map((e) => e.planned));
	const committed = sum(w.expenses.map((e) => e.committed));
	const paid = sum(w.expenses.map((e) => e.paid));
	const catering = sum(w.expenses.filter((e) => e.scalesWithGuests).map((e) => e.planned));
	const guests = Math.max(0, w.guestsTarget);
	const listedGuests = sum(w.parties.map((p) => p.count));
	const seats = sum(w.tables.map((t) => t.seats));
	const tablesNeeded = w.tableSize > 0 ? Math.ceil(guests / w.tableSize) : guests;
	const openDecisions = w.decisions.filter((d) => d.status === "À trancher").length;
	const openTasks = w.tasks.filter((t) => !t.done).length;
	let days = null;
	if (/^\d{4}-\d{2}-\d{2}$/.test(w.dateISO)) {
		const target = Date.parse(`${w.dateISO}T00:00:00Z`);
		const start = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
		days = Math.round((target - start) / 864e5);
	}
	const contradictions = [];
	if (listedGuests > 0 && listedGuests !== guests) contradictions.push(`La liste nomme ${listedGuests} personnes, le projet en prévoit ${guests}.`);
	if (w.accessibility && !/access|pmr|fauteuil|mobilit/i.test(`${w.vision} ${w.planB}`)) contradictions.push("L’accessibilité est cochée, mais ni la vision ni le plan B ne la décrivent.");
	const alerts = [];
	const push = alerts.push.bind(alerts);
	if (planned > w.budgetEnvelope) push({
		id: "budget-over",
		severity: "blocking",
		domain: "budget",
		specialist: "Budget",
		title: "Le prévisionnel dépasse l’enveloppe",
		why: "La somme des postes prévus est supérieure au budget annoncé.",
		data: `${euro(planned)} prévus pour ${euro(w.budgetEnvelope)} d’enveloppe.`,
		consequences: "Tout nouvel engagement creuse l’écart. Les postes flexibles deviennent le levier.",
		solutions: "Réduire un poste non signé, ajuster le nombre d’invités, ou relever l’enveloppe après décision.",
		next: "Ouvrir le budget et choisir un poste flexible à revoir."
	});
	if (guests > w.venueCapacity) push({
		id: "capacity",
		severity: "blocking",
		domain: "invites",
		specialist: "Planning",
		title: "La capacité du lieu est dépassée",
		why: "Le nombre d’invités prévu est supérieur à la jauge saisie.",
		data: `${guests} invités pour ${w.venueCapacity} places.`,
		consequences: "Repas, tables, sécurité et éventuellement le contrat du lieu sont en tension.",
		solutions: "Liste d’attente, second service, ou autre lieu. Rien n’est réservé automatiquement.",
		next: "Confirmer la jauge réelle auprès du lieu avant d’inviter davantage."
	});
	if (seats < guests) push({
		id: "seats",
		severity: "watch",
		domain: "tables",
		specialist: "Planning",
		title: "Il manque des places assises",
		why: "Les tables saisies ne couvrent pas les invités prévus.",
		data: `${seats} places pour ${guests} invités. ${tablesNeeded} tables de ${w.tableSize} seraient nécessaires.`,
		consequences: "Le plan de table et la commande de mobilier deviennent faux.",
		solutions: "Ajouter des tables ou réduire la liste confirmée.",
		next: "Ajuster le plan de table dans Organisation."
	});
	for (const vendor of w.vendors.filter((v) => v.status === "manquant" || v.status === "indisponible")) push({
		id: `vendor-${vendor.id}`,
		severity: vendor.critical ? "blocking" : "watch",
		domain: "prestataires",
		specialist: "Planning",
		title: vendor.status === "indisponible" ? `${vendor.role} indisponible` : `${vendor.role} encore non choisi`,
		why: vendor.status === "indisponible" ? "Le prestataire saisi ne peut plus assurer sa mission." : "Aucun prestataire n’est confirmé pour ce rôle.",
		data: vendor.suggestion?.reply === "refusée" ? `${vendor.suggestion.proposedName ?? vendor.name} a refusé. Le rôle reste ouvert.` : `${vendor.name} · ${vendor.status}.`,
		consequences: vendor.critical ? "Le jour J ou le contrat dépend de ce rôle." : "Une pièce du projet reste ouverte.",
		solutions: "Chercher un remplaçant, internaliser, ou retirer la mission. La prise de contact reste humaine.",
		next: "Noter la décision et le nom d’une alternative, sans l’engager."
	});
	const awaiting = w.vendors.map(participationOf).filter((vendor) => vendor.suggestion?.reply === "en attente");
	if (awaiting.length > 0) push({
		id: "vendor-replies",
		severity: "watch",
		domain: "prestataires",
		specialist: "Planning",
		title: `${awaiting.length} participation${awaiting.length > 1 ? "s" : ""} en attente de réponse`,
		why: "La flotte a suggéré ces présences. Aucun oui ni non n’est encore noté.",
		data: awaiting.map((vendor) => `${vendor.suggestion?.proposedName && vendor.name === "À choisir" ? vendor.suggestion.proposedName : vendor.name} · ${vendor.role}`).join(", "),
		consequences: "Le planning et les contrats liés restent provisoires.",
		solutions: "Noter la réponse reçue. AIME n’écrit pas au prestataire.",
		next: "Ouvrir Prestataires, puis valider ou refuser."
	});
	const overlaps = beatOverlaps(w.timeline);
	for (const clash of overlaps) push({
		id: `overlap-${clash}`,
		severity: "watch",
		domain: "calendrier",
		specialist: "Planning",
		title: "Créneaux trop proches",
		why: "Deux événements de la même piste se chevauchent ou se succèdent à moins de 15 minutes.",
		data: clash,
		consequences: "Prestataires ou invités ne peuvent pas être aux deux endroits.",
		solutions: "Décaler l’un des deux temps, ou assumer la compression.",
		next: "Ouvrir le cadran Jour J et comparer les pistes."
	});
	if (w.outdoor && w.weatherRisk !== "aucun" && !w.planB.trim()) push({
		id: "weather",
		severity: "blocking",
		domain: "securite",
		specialist: "Mémoire",
		title: "Pas de solution de repli",
		why: "La cérémonie est prévue dehors et un risque météo est noté, sans plan B.",
		data: `Extérieur · risque ${w.weatherRisk}.`,
		consequences: "En cas de pluie, horaire, mobilier et discours n’ont plus de lieu.",
		solutions: "Salle intérieure, tente, ou report d’une heure. À valider avec le lieu.",
		next: "Écrire le plan B dans la mémoire, puis le relire avec le lieu."
	});
	if (w.accessibility && w.outdoor) push({
		id: "access",
		severity: "info",
		domain: "securite",
		specialist: "Mémoire",
		title: "Accessibilité à préserver",
		why: "La mémoire demande un parcours accessible, y compris si la cérémonie est dehors.",
		data: "Besoin d’accessibilité coché.",
		consequences: "Un jardin sans chemin stable exclut une partie des invités.",
		solutions: "Chemin stable, places assises proches, repli de plain-pied.",
		next: "Vérifier le chemin réel lors de la visite."
	});
	for (const decision of w.decisions.filter((d) => d.status === "À trancher").slice(0, 3)) push({
		id: `decision-${decision.id}`,
		severity: "watch",
		domain: "messages",
		specialist: "Décisions",
		title: decision.title,
		why: "Cette décision est encore ouverte et bloque la suite indiquée dans son contexte.",
		data: decision.context,
		consequences: decision.options,
		solutions: "Trancher, reporter avec une date, ou retirer l’option.",
		next: "Valider explicitement dans le journal des décisions."
	});
	if (days !== null && days >= 0 && days <= 21) {
		const soon = w.tasks.filter((t) => !t.done).slice(0, 1)[0];
		if (soon) push({
			id: "due-soon",
			severity: "info",
			domain: "calendrier",
			specialist: "Planning",
			title: "Échéance proche du jour J",
			why: "Le mariage est dans moins de trois semaines et des tâches restent ouvertes.",
			data: `${days} jours · ${openTasks} tâches ouvertes.`,
			consequences: "Les prestataires n’auront plus le temps d’ajuster.",
			solutions: "Prioriser les tâches liées à un contrat ou au menu.",
			next: soon.title
		});
	}
	const roles = roleSeats(w, alerts);
	const specialists = Object.fromEntries(SPECIALIST_IDS.map((id) => [id, specialistReport(id, w, {
		planned,
		guests,
		openDecisions,
		openTasks
	})]));
	return {
		planned,
		committed,
		paid,
		remainingPay: Math.max(0, committed - paid),
		margin: w.budgetEnvelope - planned,
		over: planned > w.budgetEnvelope,
		guests,
		listedGuests,
		meals: guests,
		seats,
		tablesNeeded,
		catering,
		perGuest: guests > 0 ? catering / guests : 0,
		openDecisions,
		openTasks,
		days,
		alerts,
		specialists,
		roles,
		contradictions
	};
}
function specialistReport(id, w, snap) {
	const meta = SPECIALIST_META[id];
	if (id === "Budget") {
		const over = snap.planned > w.budgetEnvelope;
		return {
			...meta,
			domains: SPECIALIST_DOMAINS[id],
			finding: over ? "Le prévisionnel dépasse l’enveloppe indiquée." : "Le prévisionnel reste dans l’enveloppe indiquée.",
			evidence: `Prévu ${euro(snap.planned)} sur ${euro(w.budgetEnvelope)} · engagé ${euro(sum(w.expenses.map((e) => e.committed)))} · payé ${euro(sum(w.expenses.map((e) => e.paid)))}.`,
			suggestion: over ? "Revoir les postes flexibles avant tout nouvel engagement." : "Comparer les prochains devis au reste prévisionnel."
		};
	}
	if (id === "Planning") return {
		...meta,
		domains: SPECIALIST_DOMAINS[id],
		finding: `${snap.openTasks} tâche${snap.openTasks > 1 ? "s" : ""} reste${snap.openTasks > 1 ? "nt" : ""} à faire.`,
		evidence: w.tasks.filter((t) => !t.done).slice(0, 3).map((t) => `${t.title} (${t.due})`).join(" ; ") || "Toutes les tâches listées sont terminées.",
		suggestion: snap.openTasks ? "Confirmer responsables et échéances des prochaines tâches ouvertes." : "Vérifier que le plan couvre encore le jour J."
	};
	if (id === "Décisions") {
		const pending = w.decisions.filter((d) => d.status === "À trancher");
		return {
			...meta,
			domains: SPECIALIST_DOMAINS[id],
			finding: `${pending.length} décision${pending.length > 1 ? "s" : ""} reste${pending.length > 1 ? "nt" : ""} à trancher.`,
			evidence: pending.slice(0, 3).map((d) => `${d.title} · ${d.date}`).join(" ; ") || "Aucune décision en attente.",
			suggestion: pending.length ? "Traiter d’abord les choix liés à un devis ou à une échéance proche." : "Consigner les nouveaux arbitrages dans le journal."
		};
	}
	return {
		...meta,
		domains: SPECIALIST_DOMAINS[id],
		finding: w.accessibility ? "La mémoire mentionne un besoin d’accessibilité à préserver." : "La mémoire du projet sert de repère aux suggestions.",
		evidence: `${w.title} · ${w.dateLabel} · ${w.place} · ${snap.guests} invités. ${w.vision.slice(0, 180)}`,
		suggestion: w.accessibility ? "Inclure l’accessibilité et un repli dans les échanges avec le lieu." : "Comparer chaque arbitrage à la vision avant validation."
	};
}
function beatOverlaps(beats) {
	const notes = [];
	const tracks = /* @__PURE__ */ new Map();
	for (const beat of beats) {
		const list = tracks.get(beat.track) ?? [];
		list.push(beat);
		tracks.set(beat.track, list);
	}
	for (const [track, list] of tracks) {
		const sorted = [...list].sort((a, b) => minuteOf(a.time) - minuteOf(b.time));
		for (let i = 1; i < sorted.length; i += 1) {
			const gap = minuteOf(sorted[i].time) - minuteOf(sorted[i - 1].time);
			if (gap >= 0 && gap < 15) notes.push(`${track} · ${sorted[i - 1].title} et ${sorted[i].title}`);
		}
	}
	return notes;
}
function clone(w) {
	return structuredClone(w);
}
function rescaleGuests(w, value) {
	const next = clone(w);
	const prev = Math.max(1, w.guestsTarget);
	const target = Math.max(0, Math.round(value));
	next.guestsTarget = target;
	next.expenses = next.expenses.map((expense) => {
		if (!expense.scalesWithGuests) return expense;
		const unit = expense.unit ?? expense.planned / prev;
		return {
			...expense,
			unit,
			planned: Math.round(unit * target)
		};
	});
	let seats = sum(next.tables.map((t) => t.seats));
	let index = next.tables.length;
	while (seats < target && next.tableSize > 0 && index < 40) {
		index += 1;
		next.tables.push({
			id: `table-sim-${index}`,
			name: `Table proposée ${index}`,
			seats: next.tableSize
		});
		seats += next.tableSize;
	}
	if (target > prev && !next.tasks.some((t) => t.id === "task-invite-adjust")) next.tasks.unshift({
		id: "task-invite-adjust",
		title: "Ajuster les invitations au nouveau nombre",
		category: "Invités",
		due: "À planifier",
		owner: next.title,
		done: false,
		domain: "invites"
	});
	return next;
}
function shiftTimeline(w, minutes) {
	const next = clone(w);
	const start = minuteOf(w.ceremonyStart);
	const delta = Math.round(minutes);
	next.ceremonyStart = formatMinute(start + delta);
	next.timeline = next.timeline.map((beat) => {
		if (minuteOf(beat.time) + 1 < start) return beat;
		return {
			...beat,
			time: formatMinute(minuteOf(beat.time) + delta)
		};
	});
	return next;
}
function applyHypothesis(w, hypothesis) {
	if (hypothesis.type === "guests") return rescaleGuests(w, hypothesis.value);
	if (hypothesis.type === "budget") {
		const next = clone(w);
		next.budgetEnvelope = Math.max(0, Math.round(w.budgetEnvelope + hypothesis.delta));
		return next;
	}
	if (hypothesis.type === "delay") return shiftTimeline(w, hypothesis.minutes);
	if (hypothesis.type === "vendor") {
		const next = clone(w);
		next.vendors = next.vendors.map((vendor) => vendor.id === hypothesis.vendorId ? {
			...vendor,
			status: "indisponible"
		} : vendor);
		if (!next.tasks.some((t) => t.id === `task-replace-${hypothesis.vendorId}`)) {
			const vendor = w.vendors.find((v) => v.id === hypothesis.vendorId);
			next.tasks.unshift({
				id: `task-replace-${hypothesis.vendorId}`,
				title: `Trouver une alternative · ${vendor?.role ?? "prestataire"}`,
				category: "Prestataires",
				due: "Avant engagement",
				owner: next.title,
				done: false,
				domain: "prestataires"
			});
		}
		return next;
	}
	const next = clone(w);
	next.outdoor = true;
	next.weatherRisk = "pluie";
	if (!next.planB.trim()) next.planB = "Salle intérieure du lieu, à confirmer humainement.";
	return next;
}
function changedDomains(before, after, hypothesis) {
	const seeds = [];
	if (before.guests !== after.guests || before.meals !== after.meals) seeds.push("invites");
	if (before.planned !== after.planned || before.margin !== after.margin || before.catering !== after.catering) seeds.push("budget");
	if (before.seats !== after.seats || before.tablesNeeded !== after.tablesNeeded) seeds.push("tables");
	if (hypothesis.type === "delay") seeds.push("calendrier", "logistique", "prestataires");
	if (hypothesis.type === "vendor") seeds.push("prestataires", "contrats");
	if (hypothesis.type === "weather") seeds.push("securite", "calendrier");
	if (hypothesis.type === "budget") seeds.push("cagnotte");
	return closeDeps(seeds.length ? seeds : ["budget"]);
}
function solutionsFor(w, hypothesis, after) {
	if (hypothesis.type === "guests") {
		const extra = after.planned - assess(w).planned;
		return [
			{
				id: "assume",
				title: "Assumer le surcoût et ajouter les tables",
				costDelta: extra,
				timeNote: "Quelques jours pour le plan de table",
				humanNote: "Prévenir le traiteur et le lieu",
				preference: "Si la jauge le permet",
				summary: "Le nombre de repas suit les invités. Les tables proposées couvrent les places."
			},
			{
				id: "menu",
				title: "Simplifier le menu pour absorber l’écart",
				costDelta: Math.round(extra * .45),
				timeNote: "Un échange avec le traiteur",
				humanNote: "Le menu change pour tout le monde",
				preference: "Si l’enveloppe est ferme",
				summary: "Hypothèse : le couvert baisse d’environ 15 %. À faire chiffrer, pas à signer ici."
			},
			{
				id: "waitlist",
				title: "Garder la jauge et ouvrir une liste d’attente",
				costDelta: 0,
				timeNote: "Immédiat",
				humanNote: "Certaines personnes seront prévenues plus tard",
				preference: "Si le lieu est déjà juste",
				summary: "Le projet réel ne grandit pas tant que vous ne confirmez pas les places."
			}
		];
	}
	if (hypothesis.type === "budget") {
		const flexible = sum(w.expenses.filter((e) => e.flexible && e.committed === 0).map((e) => e.planned));
		return [
			{
				id: "flex",
				title: "Réduire les postes flexibles non engagés",
				costDelta: -Math.min(flexible, Math.abs(hypothesis.delta)),
				timeNote: "Cette semaine",
				humanNote: "Fleurs, tenues ou extras, pas les contrats signés",
				preference: "Le moins visible pour les invités",
				summary: "On ne touche pas aux acomptes déjà versés."
			},
			{
				id: "guests",
				title: "Ajuster le nombre d’invités",
				costDelta: -Math.round(after.perGuest * 10),
				timeNote: "Selon les réponses",
				humanNote: "Conversation délicate",
				preference: "Si le couvert pèse le plus",
				summary: "Chaque invitation en moins réduit surtout le traiteur, pas le lieu forfaitaire."
			},
			{
				id: "accept",
				title: "Garder le projet et trancher la marge",
				costDelta: hypothesis.delta,
				timeNote: "Une décision",
				humanNote: "Assumer ou relever l’enveloppe",
				preference: "Si l’expérience prime",
				summary: "La marge devient un choix explicite, pas un oubli."
			}
		];
	}
	if (hypothesis.type === "delay") return [
		{
			id: "shift",
			title: "Décaler la suite du jour J",
			costDelta: 0,
			timeNote: `${hypothesis.minutes} min`,
			humanNote: "Prévenir officiant, photo, repas",
			preference: "Si tout le monde peut suivre",
			summary: "Les temps à partir de la cérémonie bougent ensemble."
		},
		{
			id: "compress",
			title: "Compresser le cocktail",
			costDelta: 0,
			timeNote: "Cocktail plus court",
			humanNote: "Le traiteur doit être d’accord",
			preference: "Pour protéger l’heure du dîner",
			summary: "Le dîner reste, le temps libre rétrécit."
		},
		{
			id: "hold",
			title: "Tenir l’heure prévue",
			costDelta: 0,
			timeNote: "Aucun décalage",
			humanNote: "Accepter de commencer sans les retardataires",
			preference: "Si les prestataires ont une fin de service",
			summary: "Le projet réel ne change pas."
		}
	];
	if (hypothesis.type === "vendor") return [
		{
			id: "replace",
			title: "Noter un remplaçant à contacter",
			costDelta: 0,
			timeNote: "Quelques jours",
			humanNote: "Appel à passer vous-mêmes",
			preference: "Garder le rôle",
			summary: "Aucun prestataire n’est contacté ni payé par AIME."
		},
		{
			id: "internal",
			title: "Reprendre la mission en interne",
			costDelta: -500,
			timeNote: "Charge le jour J",
			humanNote: "Un proche doit être d’accord",
			preference: "Pour un rôle non critique",
			summary: "Le coût baisse seulement si vous retirez la ligne du budget."
		},
		{
			id: "pause",
			title: "Bloquer les décisions dépendantes",
			costDelta: 0,
			timeNote: "Jusqu’au choix",
			humanNote: "Ne rien signer en attendant",
			preference: "Si le rôle est central",
			summary: "Les contrats liés restent en brouillon."
		}
	];
	return [
		{
			id: "inside",
			title: "Activer le repli intérieur",
			costDelta: 0,
			timeNote: "Le jour J, décision H-3",
			humanNote: "Accord du lieu déjà à obtenir",
			preference: "Le plus simple",
			summary: w.planB || "Salle intérieure à confirmer."
		},
		{
			id: "tent",
			title: "Prévoir une tente",
			costDelta: 1800,
			timeNote: "À chiffrer",
			humanNote: "Installation et sol",
			preference: "Si le jardin compte beaucoup",
			summary: "Montant indicatif, pas un devis."
		},
		{
			id: "later",
			title: "Décaler la cérémonie d’une heure",
			costDelta: 0,
			timeNote: "60 min",
			humanNote: "Revoir photo et repas",
			preference: "Si la pluie est passagère",
			summary: "Même mécanique qu’un retard, à simuler à part."
		}
	];
}
function simulate(w, hypothesis, label) {
	const before = assess(w);
	const draft = applyHypothesis(w, hypothesis);
	const after = assess(draft);
	const chain = changedDomains(before, after, hypothesis);
	const assumptions = [
		"Les postes « au couvert » suivent le nombre d’invités. Les forfaits lieu ne bougent pas.",
		"Les tables ajoutées sont des propositions, pas une commande.",
		"Aucun contrat n’est envoyé ni modifié chez un tiers."
	];
	const missing = [];
	if (!w.expenses.some((e) => e.scalesWithGuests)) missing.push("Aucun poste n’est marqué comme variant avec les invités.");
	if (hypothesis.type === "vendor" && !w.vendors.some((v) => v.id === hypothesis.vendorId)) missing.push("Prestataire introuvable dans ce mariage.");
	if (!w.planB && hypothesis.type === "weather") missing.push("Le plan B précis du lieu n’est pas encore écrit.");
	return {
		hypothesis,
		label: label ?? hypothesisLabel(hypothesis, w),
		draft,
		before,
		after,
		chain,
		assumptions,
		missing,
		solutions: solutionsFor(w, hypothesis, after)
	};
}
function hypothesisLabel(hypothesis, w) {
	if (hypothesis.type === "guests") return `Passer à ${hypothesis.value} invités`;
	if (hypothesis.type === "budget") return hypothesis.delta < 0 ? `Réduire l’enveloppe de ${euro(Math.abs(hypothesis.delta))}` : `Augmenter l’enveloppe de ${euro(hypothesis.delta)}`;
	if (hypothesis.type === "delay") return `Décaler la cérémonie de ${hypothesis.minutes} minutes`;
	if (hypothesis.type === "vendor") return `Indisponibilité · ${w.vendors.find((v) => v.id === hypothesis.vendorId)?.role ?? "prestataire"}`;
	return "Plan B météo";
}
var numberIn = (text) => {
	const digits = text.replace(/[^\d]/g, "");
	return digits ? Number(digits) : NaN;
};
function parseIntent(text, w) {
	const raw = text.trim();
	const norm = raw.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
	const extra = norm.match(/(\d+)\s*personnes?\s+suppl/);
	if (extra) return {
		kind: "simulate",
		hypothesis: {
			type: "guests",
			value: w.guestsTarget + Number(extra[1])
		},
		label: `Inviter ${extra[1]} personnes de plus`
	};
	const range = norm.match(/de\s+(\d+)\s+a\s+(\d+)/);
	if (range && /invit|personnes|convives/.test(norm)) return {
		kind: "simulate",
		hypothesis: {
			type: "guests",
			value: Number(range[2])
		},
		label: `Passer de ${range[1]} à ${range[2]} invités`
	};
	if (/budget/.test(norm) && /redui|baisse|moins|econom/.test(norm)) {
		const amount = numberIn(norm.match(/(\d[\d\s\u00a0]{2,})/)?.[1] ?? "");
		const delta = Number.isFinite(amount) && amount > 0 ? -amount : -3e3;
		return {
			kind: "simulate",
			hypothesis: {
				type: "budget",
				delta
			},
			label: `Réduire le budget de ${euro(Math.abs(delta))}`
		};
	}
	if (/retard|decal/.test(norm)) {
		const mins = norm.match(/(\d+)\s*(min|minute)/);
		const hours = norm.match(/(\d+)\s*h/);
		const minutes = mins ? Number(mins[1]) : hours ? Number(hours[1]) * 60 : 30;
		return {
			kind: "simulate",
			hypothesis: {
				type: "delay",
				minutes
			},
			label: `Retard de cérémonie · ${minutes} min`
		};
	}
	if (/indisponib|annule|desiste/.test(norm)) return {
		kind: "simulate",
		hypothesis: {
			type: "vendor",
			vendorId: (w.vendors.find((v) => v.critical && v.status !== "indisponible") ?? w.vendors[0])?.id ?? "absent"
		},
		label: "Indisponibilité d’un prestataire"
	};
	if (/exterieur|plan b|meteo|pluie/.test(norm)) return {
		kind: "simulate",
		hypothesis: { type: "weather" },
		label: "Cérémonie dehors avec plan B"
	};
	if (/theme|cinema|ambiance|imagine/.test(norm)) return {
		kind: "create",
		theme: raw,
		label: "Direction à imaginer"
	};
	return {
		kind: "ask",
		topic: raw,
		label: "Question au projet"
	};
}
function genesis(text) {
	const norm = text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
	const guestMatch = norm.match(/(\d+)\s*(invit|personnes|convives)/);
	const budgetMatch = norm.match(/(\d[\d\s]{2,})\s*(€|eur|euros)/) ?? norm.match(/budget[^\d]{0,12}(\d[\d\s]{2,})/);
	const dateMatch = text.match(/(\d{1,2})\s+(janvier|février|fevrier|mars|avril|mai|juin|juillet|août|aout|septembre|octobre|novembre|décembre|decembre)\s+(\d{4})/i);
	const placeMatch = text.match(/(?:à|a|au|en)\s+([A-ZÉÈÀ][\p{L}'’\- ]{2,40})/u);
	const guests = guestMatch ? Number(guestMatch[1]) : 80;
	const budget = budgetMatch ? numberIn(budgetMatch[1]) : 2e4;
	const fields = [
		{
			key: "guests",
			label: "Invités",
			value: guestMatch ? String(guests) : "80",
			status: guestMatch ? "confirmé" : "proposé"
		},
		{
			key: "budget",
			label: "Enveloppe",
			value: euro(Number.isFinite(budget) ? budget : 2e4),
			status: budgetMatch ? "confirmé" : "proposé"
		},
		{
			key: "date",
			label: "Date",
			value: dateMatch ? dateMatch[0] : "À choisir",
			status: dateMatch ? "confirmé" : "manquant"
		},
		{
			key: "place",
			label: "Lieu",
			value: placeMatch ? placeMatch[1].trim() : "À trouver",
			status: placeMatch ? "déduit" : "manquant"
		},
		{
			key: "tone",
			label: "Ton",
			value: /intime|simple|chaleur/.test(norm) ? "Intime et chaleureux" : "À préciser",
			status: /intime|simple|chaleur/.test(norm) ? "déduit" : "manquant"
		}
	];
	const baseGuests = guestMatch ? guests : 80;
	const baseBudget = Number.isFinite(budget) ? budget : 2e4;
	const scenarios = [
		{
			id: "economique",
			title: "Économique",
			guests: Math.max(20, Math.round(baseGuests * .75)),
			budget: Math.round(baseBudget * .75),
			note: "Liste plus courte, décor sobre, un seul menu."
		},
		{
			id: "equilibre",
			title: "Équilibré",
			guests: baseGuests,
			budget: baseBudget,
			note: "Le projet tel qu’il se lit dans la phrase, sans supplément."
		},
		{
			id: "experience",
			title: "Expérience prioritaire",
			guests: baseGuests,
			budget: Math.round(baseBudget * 1.2),
			note: "Même assemblée, plus de marge pour le lieu, la musique et le repas."
		}
	];
	return {
		source: text.trim(),
		fields,
		scenarios,
		missions: [
			{
				title: "Fixer la date ou une saison",
				domain: "calendrier",
				due: "Cette semaine"
			},
			{
				title: "Écrire la jauge du lieu",
				domain: "invites",
				due: "Avant les invitations"
			},
			{
				title: "Demander deux devis traiteur",
				domain: "budget",
				due: "Sous 15 jours"
			}
		]
	};
}
function weddingFromScenario(base, result, id) {
	const scenario = result.scenarios.find((s) => s.id === id) ?? result.scenarios[1];
	let next = rescaleGuests(base, scenario.guests);
	next = {
		...next,
		id: `w-${id}-${Math.random().toString(36).slice(2, 8)}`,
		title: "Nouvelle union",
		budgetEnvelope: scenario.budget,
		vision: `${result.source}\n\nScénario ${scenario.title}. ${scenario.note}`,
		place: result.fields.find((f) => f.key === "place")?.value || base.place,
		dateLabel: result.fields.find((f) => f.key === "date")?.value || "Date à choisir",
		journal: [],
		calcLog: [],
		lastEffect: null,
		creations: []
	};
	return next;
}
var CREATIVE_KINDS = [
	{
		id: "direction",
		label: "Direction artistique"
	},
	{
		id: "theme",
		label: "Thématique et ambiance"
	},
	{
		id: "palette",
		label: "Palette de couleurs"
	},
	{
		id: "decor",
		label: "Décoration et scénographie"
	},
	{
		id: "paper",
		label: "Faire-part et papeterie"
	},
	{
		id: "programme",
		label: "Programme"
	},
	{
		id: "speech",
		label: "Discours et textes"
	},
	{
		id: "photo",
		label: "Concepts photographiques"
	},
	{
		id: "music",
		label: "Animations et musique"
	},
	{
		id: "menu",
		label: "Idées de menus"
	},
	{
		id: "site",
		label: "Site événementiel"
	},
	{
		id: "guests",
		label: "Expérience des invités"
	}
];
function deterministicCreation(kind, brief, w) {
	const label = CREATIVE_KINDS.find((k) => k.id === kind)?.label ?? "Proposition";
	const theme = brief.trim() || w.vision.slice(0, 180) || "un mariage clair et chaleureux";
	const palette = /italien|cin[eé]ma/i.test(theme) ? "Ivoire, noir profond, rouge tomate, or mat" : "Crème, encre, sauge, une seule couleur vive";
	const assessment = assess(w);
	const constraints = [
		assessment.over ? `Le prévisionnel dépasse déjà l’enveloppe de ${euro(Math.abs(assessment.margin))}. Cette idée reste un texte, pas une commande.` : `Marge prévisionnelle actuelle : ${euro(assessment.margin)}.`,
		w.accessibility ? "Prévoir un parcours accessible et des places assises." : "Aucune contrainte d’accessibilité n’est cochée.",
		w.outdoor ? `Extérieur prévu. Plan B : ${w.planB || "non écrit"}.` : "Pas de cérémonie extérieure notée."
	];
	return {
		kind,
		title: label,
		body: {
			direction: `Tenir une ligne simple : ${theme}. Peu d’objets, beaucoup d’air, une seule matière qui revient (papier, lin ou bois).`,
			theme: `Fil conducteur proposé à partir de « ${theme} ». Trois motifs maximum, répétés du faire-part au plan de table.`,
			palette,
			decor: "Une table longue ou des tables rondes nues, une seule composition florale centrale, des bougies basses seulement si le lieu l’autorise.",
			paper: "Carte courte : noms, date, lieu, une phrase de la vision. RSVP manuscrit ou lien, pas les deux.",
			programme: "Cérémonie, temps libre, repas, danse. Chaque temps tient en une ligne lisible par quelqu’un qui n’a pas suivi les préparatifs.",
			speech: "Deux minutes. Un souvenir précis, un remerciement, une phrase sur la suite. Pas de liste d’anecdotes.",
			photo: "Portraits à la lumière du lieu, un plan large du groupe, et le détail que les mariés veulent garder (mains, table, chemin).",
			music: "Entrée instrumentale courte, repas à voix basse, danse seulement après le dessert. La playlist du dîner reste à valider.",
			menu: "Un menu unique annoncé, une alternative sans le plat principal, de l’eau servie sans attendre. À faire chiffrer par le traiteur.",
			site: "Une page : date, lieu, heure, plan B météo, hébergement. Pas de paiement en ligne.",
			guests: "À l’arrivée : un mot clair, une personne identifiée pour les questions, des places pour ceux qui ne restent pas debout."
		}[kind] ?? `Proposition liée à : ${theme}`,
		palette,
		constraints
	};
}
function mayInvokeModel(consent) {
	return consent === true;
}
function buildCycle(before, after, reason) {
	const a = assess(before);
	const b = assess(after);
	const seeds = [];
	if (a.guests !== b.guests) seeds.push("invites");
	if (a.planned !== b.planned || a.margin !== b.margin) seeds.push("budget");
	if (a.seats !== b.seats) seeds.push("tables");
	if (a.openTasks !== b.openTasks) seeds.push("calendrier");
	if (before.vendors.some((v, i) => v.status !== after.vendors[i]?.status)) seeds.push("prestataires");
	if (before.planB !== after.planB || before.weatherRisk !== after.weatherRisk) seeds.push("securite");
	const chain = closeDeps(seeds.length ? seeds : ["souvenirs"]);
	const seen = /* @__PURE__ */ new Set();
	return [
		{
			step: "observer",
			detail: `Modification : ${reason}`
		},
		{
			step: "comprendre",
			detail: chain.map((id) => DOMAIN_LABEL[id]).join(" · ")
		},
		{
			step: "anticiper",
			detail: b.alerts[0]?.title ?? "Aucun risque bloquant nouveau."
		},
		{
			step: "simuler",
			detail: `Marge ${euro(a.margin)} → ${euro(b.margin)} · repas ${a.meals} → ${b.meals}`
		},
		{
			step: "coordonner",
			detail: SPECIALIST_IDS.map((id) => `${id} : ${b.specialists[id].finding}`).join(" | ")
		},
		{
			step: "proposer",
			detail: b.alerts[0]?.next ?? b.specialists.Budget.suggestion
		},
		{
			step: "verifier",
			detail: b.contradictions[0] ?? "Pas de contradiction nouvelle entre liste, vision et chiffres."
		},
		{
			step: "memoriser",
			detail: "Journal local mis à jour. Aucune action externe."
		}
	].filter((line) => {
		const key = `${line.step}:${line.detail}`;
		if (seen.has(key)) return false;
		seen.add(key);
		return true;
	});
}
function participationOf(vendor) {
	if (vendor.suggestion) return vendor;
	if (vendor.status !== "option" && vendor.status !== "manquant") return vendor;
	return {
		...vendor,
		suggestion: {
			by: "flotte",
			pitch: vendor.status === "option" ? "Option encore ouverte. La flotte demande un oui ou un non, sans écrire au prestataire." : "Poste sans nom confirmé. La suggestion reste ouverte tant qu’une réponse n’est pas notée.",
			reply: "en attente"
		}
	};
}
function replyToVendor(w, id, reply) {
	return {
		...w,
		vendors: w.vendors.map((raw) => {
			const vendor = participationOf(raw);
			if (vendor.id !== id || vendor.suggestion?.reply !== "en attente") return raw;
			const suggestion = vendor.suggestion;
			if (!suggestion) return raw;
			if (reply === "acceptée") {
				const named = suggestion.proposedName && vendor.name === "À choisir" ? suggestion.proposedName : vendor.name;
				return {
					...vendor,
					name: named,
					status: "confirmé",
					suggestion: {
						...suggestion,
						reply
					}
				};
			}
			return {
				...vendor,
				status: vendor.status === "manquant" ? "manquant" : "indisponible",
				suggestion: {
					...suggestion,
					reply
				}
			};
		})
	};
}
function withMemory(before, after, reason, at) {
	const cycle = buildCycle(before, after, reason);
	const a = assess(before);
	const b = assess(after);
	const next = clone(after);
	next.journal = [{
		id: `j-${before.journal.length + 1}`,
		at,
		reason,
		summary: cycle[3]?.detail ?? reason
	}, ...before.journal].slice(0, 60);
	next.calcLog = [...cycle.map((line, index) => ({
		id: `c-${before.calcLog.length + index + 1}`,
		at,
		step: line.step,
		detail: line.detail
	})), ...before.calcLog].slice(0, 80);
	next.lastEffect = {
		summary: reason,
		deltas: [
			{
				label: "Invités",
				before: String(a.guests),
				after: String(b.guests)
			},
			{
				label: "Repas",
				before: String(a.meals),
				after: String(b.meals)
			},
			{
				label: "Prévu",
				before: euro(a.planned),
				after: euro(b.planned)
			},
			{
				label: "Marge",
				before: euro(a.margin),
				after: euro(b.margin)
			},
			{
				label: "Places",
				before: String(a.seats),
				after: String(b.seats)
			}
		].filter((row) => row.before !== row.after)
	};
	return next;
}
function serializeLibrary(library) {
	return JSON.stringify(library);
}
function parseLibrary(raw) {
	let value;
	try {
		value = JSON.parse(raw);
	} catch {
		return {
			ok: false,
			error: "Ce fichier n’est pas un JSON lisible."
		};
	}
	if (!value || typeof value !== "object") return {
		ok: false,
		error: "Archive vide."
	};
	const lib = value;
	if (lib.version !== 2 || !Array.isArray(lib.weddings) || typeof lib.activeId !== "string") return {
		ok: false,
		error: "Cette archive n’est pas une mémoire AIME version 2."
	};
	if (!lib.weddings.some((w) => w.id === lib.activeId)) return {
		ok: false,
		error: "Le mariage actif est introuvable dans l’archive."
	};
	const ids = /* @__PURE__ */ new Set();
	for (const wedding of lib.weddings) {
		if (!wedding || typeof wedding.id !== "string" || typeof wedding.title !== "string") return {
			ok: false,
			error: "Un mariage de l’archive est incomplet."
		};
		if (ids.has(wedding.id)) return {
			ok: false,
			error: "Deux mariages portent le même identifiant."
		};
		ids.add(wedding.id);
	}
	return {
		ok: true,
		library: {
			...lib,
			consent: false
		}
	};
}
export { weddingFromScenario as _, assess as a, genesis as c, parseIntent as d, parseLibrary as f, simulate as g, serializeLibrary as h, applyHypothesis as i, mayInvokeModel as l, replyToVendor as m, DOMAIN_IDS as n, deterministicCreation as o, participationOf as p, DOMAIN_LABEL as r, euro as s, CREATIVE_KINDS as t, minuteOf as u, withMemory as v };
