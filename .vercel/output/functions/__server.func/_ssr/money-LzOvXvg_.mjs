// node_modules/.nitro/vite/services/ssr/assets/money-LzOvXvg_.js
function addDays(iso, days) {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || !Number.isInteger(days)) return null;
	const [year, month, day] = iso.split("-").map(Number);
	const date = new Date(Date.UTC(year, month - 1, day));
	if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
	date.setUTCDate(date.getUTCDate() + days);
	return date.toISOString().slice(0, 10);
}
/** Échéancier en centimes. La dernière ligne non nulle absorbe l’arrondi. 0 % ne crée aucune transaction. */
function buildSchedule(priceCents, parts, weddingISO, keyPrefix) {
	if (!Number.isInteger(priceCents) || priceCents < 0) return {
		ok: false,
		reason: "Le prix doit être un nombre entier de centimes, positif ou nul."
	};
	if (!Array.isArray(parts) || parts.length === 0 || parts.length > 12) return {
		ok: false,
		reason: "L’échéancier doit avoir entre 1 et 12 lignes."
	};
	if (parts.some((part) => !Number.isInteger(part.percent) || part.percent < 0 || part.percent > 100 || !Number.isInteger(part.offsetDays))) return {
		ok: false,
		reason: "Chaque pourcentage est un entier entre 0 et 100."
	};
	const sum = parts.reduce((total, part) => total + part.percent, 0);
	if (sum === 0 || priceCents === 0) return {
		ok: true,
		rows: []
	};
	if (sum !== 100) return {
		ok: false,
		reason: "Les pourcentages doivent totaliser 100, ou être tous à 0."
	};
	const dated = parts.map((part) => ({
		part,
		due: addDays(weddingISO, part.offsetDays)
	}));
	if (dated.some((row) => !row.due)) return {
		ok: false,
		reason: "La date du mariage ne permet pas de calculer les échéances."
	};
	const active = dated.filter((row) => row.part.percent > 0);
	let allocated = 0;
	const rows = [];
	active.forEach((row, index) => {
		const amount = index === active.length - 1 ? priceCents - allocated : Math.floor(priceCents * row.part.percent / 100);
		allocated += amount;
		if (amount <= 0 || !row.due) return;
		const kind = row.part.kind;
		rows.push({
			id: `${keyPrefix}-${index + 1}`,
			due: row.due,
			amountCents: amount,
			kind,
			status: "prevue",
			key: `demo:${keyPrefix}:${index + 1}:paid`
		});
	});
	if (rows.reduce((total, row) => total + row.amountCents, 0) !== priceCents) return {
		ok: false,
		reason: "L’échéancier ne retombe pas sur le prix."
	};
	return {
		ok: true,
		rows
	};
}
function applyWebhook(rows, keys, event, providerUp, halted) {
	if (!providerUp) return {
		ok: false,
		reason: "Fournisseur de paiement indisponible. Aucune écriture.",
		rows,
		keys
	};
	if (halted) return {
		ok: false,
		reason: "Arrêt d’urgence. Aucun mouvement.",
		rows,
		keys
	};
	if (keys.includes(event.key)) return {
		ok: true,
		rows,
		keys,
		duplicate: true
	};
	const target = rows.find((row) => row.id === event.installmentId);
	if (!target) return {
		ok: false,
		reason: "Échéance introuvable.",
		rows,
		keys
	};
	if (event.type === "paid") {
		if (target.status === "annulee") return {
			ok: false,
			reason: "Échéance annulée.",
			rows,
			keys
		};
		if (target.amountCents <= 0) return {
			ok: false,
			reason: "Un montant nul ne crée pas de transaction.",
			rows,
			keys
		};
		return {
			ok: true,
			duplicate: false,
			keys: [...keys, event.key],
			rows: rows.map((row) => row.id === target.id ? {
				...row,
				status: "recue"
			} : row)
		};
	}
	if (target.status !== "recue") return {
		ok: false,
		reason: "Rien à rembourser sur cette échéance.",
		rows,
		keys
	};
	return {
		ok: true,
		duplicate: false,
		keys: [...keys, event.key],
		rows: rows.map((row) => row.id === target.id ? {
			...row,
			status: "remboursee"
		} : row)
	};
}
function planReminders(rows, today, offsets, seen, stopped) {
	if (stopped) return [];
	const notes = [];
	for (const row of rows) {
		if (row.status !== "prevue" && row.status !== "exigee") continue;
		for (const offset of offsets) {
			const when = addDays(row.due, offset);
			const id = `${row.id}:${offset}`;
			if (when === today && !seen.includes(id)) notes.push({
				id,
				installmentId: row.id,
				offset,
				due: row.due
			});
		}
	}
	return notes;
}
var DEFAULT_REMINDERS = [
	-30,
	-15,
	-7,
	-3,
	0,
	3,
	7
];
function dailyScan(weddings, today) {
	const findings = [];
	for (const wedding of weddings) {
		const agency = wedding.agency;
		if (!agency) continue;
		const stopped = agency.halted || agency.dispute;
		for (const mission of agency.missions) {
			if (mission.state === "refusee" || mission.state === "cloturee") continue;
			for (const row of mission.installments) if ((row.status === "prevue" || row.status === "exigee") && row.due < today) findings.push({
				weddingId: wedding.id,
				code: "impaye",
				detail: `${mission.role} · échéance ${row.due} non confirmée.`
			});
			if (!stopped) for (const note of planReminders(mission.installments, today, DEFAULT_REMINDERS, agency.reminded, false)) findings.push({
				weddingId: wedding.id,
				code: "relance",
				detail: `${mission.role} · J${note.offset >= 0 ? "+" : ""}${note.offset} · non envoyée (aucun service configuré).`
			});
			if (mission.state === "contractualisee" && mission.installments.some((row) => row.kind === "acompte" && row.status === "prevue" && row.due <= today)) findings.push({
				weddingId: wedding.id,
				code: "acompte",
				detail: `${mission.role} · acompte prévu non reçu.`
			});
		}
	}
	return findings;
}
var CONTRACTED = [
	"contractualisee",
	"acompte_recu",
	"realisee",
	"solde_regle",
	"cloturee"
];
function snapshotFinances(wedding, commissionBps = 0) {
	const missions = wedding.agency?.missions ?? [];
	const forecastCents = Math.round(wedding.budgetEnvelope * 100);
	let contractedCents = 0;
	let invoicedCents = 0;
	let collectedCents = 0;
	let paidOutCents = 0;
	let remainingToCollectCents = 0;
	let vendorFundsCents = 0;
	let organizerCents = 0;
	for (const mission of missions) {
		if (CONTRACTED.includes(mission.state) || mission.state === "devis_accepte") contractedCents += mission.priceCents;
		const billed = mission.installments.filter((row) => row.status !== "annulee");
		invoicedCents += billed.reduce((total, row) => total + row.amountCents, 0);
		for (const row of mission.installments) {
			if (row.status === "recue") {
				collectedCents += row.amountCents;
				if (mission.model === "direct") vendorFundsCents += row.amountCents;
				if (mission.model === "organisateur") organizerCents += row.amountCents;
			}
			if (row.status === "remboursee") paidOutCents += row.amountCents;
			if (row.status === "prevue" || row.status === "exigee") remainingToCollectCents += row.amountCents;
		}
	}
	const commissionCents = Math.floor(organizerCents * commissionBps / 1e4);
	const platformRevenueCents = organizerCents + commissionCents;
	const treasuryCents = collectedCents - paidOutCents - vendorFundsCents;
	return {
		forecastCents,
		contractedCents,
		invoicedCents,
		collectedCents,
		paidOutCents,
		remainingToPayCents: remainingToCollectCents,
		remainingToCollectCents,
		treasuryCents,
		futureCommitmentsCents: remainingToCollectCents,
		commissionCents,
		vendorFundsCents,
		platformRevenueCents,
		socialChargesCents: null,
		reservesCents: 0,
		forecastResultCents: platformRevenueCents - paidOutCents
	};
}
/** Export prérempli pour un mapping Pennylane. Ce n’est pas un FEC certifié. */
function pennylaneCsv(wedding) {
	const lines = ["Date,Numéro de compte,Débit,Crédit,Libellé"];
	for (const mission of wedding.agency?.missions ?? []) for (const row of mission.installments) {
		if (row.status !== "recue" && row.status !== "remboursee") continue;
		const euros = (row.amountCents / 100).toFixed(2);
		const account = mission.model === "direct" ? "467100" : mission.model === "salaire" ? "641100" : "706100";
		const label = `${mission.model === "direct" ? "Fonds prestataire" : mission.model === "salaire" ? "Salaire" : "Prestation structure"} · ${mission.role}`.replaceAll(",", " ");
		if (row.status === "recue") lines.push(`${row.due},${account},0.00,${euros},${label}`);
		else lines.push(`${row.due},${account},${euros},0.00,Remboursement ${label}`);
	}
	return lines.join("\n");
}
export { snapshotFinances as a, pennylaneCsv as i, buildSchedule as n, dailyScan as r, applyWebhook as t };
