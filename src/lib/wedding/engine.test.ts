import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  applyToOne,
  assess,
  buildCycle,
  closeDeps,
  deterministicCreation,
  genesis,
  mayInvokeModel,
  parseIntent,
  parseLibrary,
  serializeLibrary,
  replyToVendor,
  simulate,
} from "./engine.ts";
import { roleSeats } from "./roles.ts";
import { demoWedding, freshLibrary } from "./seed.ts";
import type { Library, Wedding } from "./types.ts";

function fixture(patch: Partial<Wedding> = {}): Wedding {
  const base = demoWedding();
  return {
    ...base,
    id: "fixture",
    guestsTarget: 80,
    venueCapacity: 90,
    budgetEnvelope: 20000,
    expenses: [
      { id: "food", name: "Traiteur", planned: 6400, committed: 2000, paid: 1000, note: "", scalesWithGuests: true, flexible: false, unit: 80 },
      { id: "room", name: "Lieu", planned: 5000, committed: 5000, paid: 2500, note: "", scalesWithGuests: false, flexible: false },
    ],
    parties: [],
    tables: [
      { id: "t1", name: "Table 1", seats: 10 },
      { id: "t2", name: "Table 2", seats: 10 },
    ],
    vendors: [{ id: "chef", name: "Maison", role: "Traiteur", status: "confirmé", cost: 6400, from: "17:00", until: "23:00", critical: true }],
    timeline: [
      { id: "a", time: "16:00", title: "Cérémonie", track: "ceremonie", owner: "Couple" },
      { id: "b", time: "19:00", title: "Dîner", track: "prestataires", owner: "Traiteur" },
    ],
    ceremonyStart: "16:00",
    outdoor: true,
    weatherRisk: "pluie",
    planB: "",
    accessibility: false,
    journal: [],
    calcLog: [],
    ...patch,
  };
}

describe("moteur AIME mariage", () => {
  it("referme le graphe sans boucle quand budget et contrats se renvoient l’un l’autre", () => {
    const chain = closeDeps(["budget"]);
    assert.equal(new Set(chain).size, chain.length);
    assert.ok(chain.includes("budget"));
    assert.ok(chain.includes("contrats"));
  });

  it("recalcule repas, traiteur, tables et budget quand on passe de 80 à 100 invités", () => {
    const w = fixture();
    const sim = simulate(w, { type: "guests", value: 100 });
    assert.equal(w.guestsTarget, 80);
    assert.equal(sim.after.meals, 100);
    assert.equal(sim.after.guests, 100);
    assert.equal(sim.after.catering, 8000);
    assert.ok(sim.after.seats >= 100);
    assert.ok(sim.after.tablesNeeded >= 10);
    assert.ok(sim.after.planned > sim.before.planned);
    assert.ok(sim.chain.includes("invites"));
    assert.ok(sim.chain.includes("budget"));
    assert.ok(sim.chain.includes("tables"));
    assert.ok(sim.solutions.length >= 2);
    assert.ok(sim.assumptions.length > 0);
  });

  it("réduit l’enveloppe de 3 000 € sans modifier le mariage réel", () => {
    const w = fixture();
    const sim = simulate(w, { type: "budget", delta: -3000 });
    assert.equal(w.budgetEnvelope, 20000);
    assert.equal(sim.draft.budgetEnvelope, 17000);
    assert.equal(sim.after.margin, sim.before.margin - 3000);
    assert.ok(sim.solutions.some((s) => /flexible|invit|marge/i.test(s.title)));
  });

  it("décale la cérémonie et les temps suivants", () => {
    const w = fixture();
    const sim = simulate(w, { type: "delay", minutes: 45 });
    assert.equal(sim.draft.ceremonyStart, "16:45");
    assert.equal(sim.draft.timeline.find((b) => b.id === "a")?.time, "16:45");
    assert.equal(sim.draft.timeline.find((b) => b.id === "b")?.time, "19:45");
    assert.equal(w.timeline[0]?.time, "16:00");
    assert.ok(sim.chain.includes("calendrier"));
  });

  it("marque un prestataire indisponible et ouvre une suite humaine", () => {
    const w = fixture();
    const sim = simulate(w, { type: "vendor", vendorId: "chef" });
    assert.equal(sim.draft.vendors[0]?.status, "indisponible");
    assert.ok(sim.after.alerts.some((a) => a.id === "vendor-chef"));
    assert.ok(sim.draft.tasks.some((t) => /alternative/i.test(t.title)));
    assert.equal(w.vendors[0]?.status, "confirmé");
  });

  it("signale l’absence de plan B météo puis propose un repli", () => {
    const w = fixture();
    const before = assess(w);
    assert.ok(before.alerts.some((a) => a.id === "weather"));
    const sim = simulate(w, { type: "weather" });
    assert.ok(sim.draft.planB.trim().length > 0);
    assert.equal(assess(sim.draft).alerts.some((a) => a.id === "weather"), false);
  });

  it("refuse l’appel génératif sans consentement", () => {
    assert.equal(mayInvokeModel(false), false);
    assert.equal(mayInvokeModel(true), true);
  });

  it("reste utilisable quand le modèle est indisponible", () => {
    const proposal = deterministicCreation("theme", "Imagine notre mariage sur le thème du cinéma italien.", fixture());
    assert.match(proposal.body, /cinéma italien|italien/i);
    assert.ok(proposal.constraints.length >= 1);
    assert.equal(proposal.kind, "theme");
  });

  it("sauve et restaure une archive, et isole deux mariages", () => {
    const library = freshLibrary();
    const other = fixture();
    const packed: Library = { ...library, weddings: [...library.weddings, other] };
    const raw = serializeLibrary(packed);
    const back = parseLibrary(raw);
    assert.equal(back.ok, true);
    if (!back.ok) return;
    assert.equal(back.library.consent, false);
    assert.equal(back.library.weddings.length, 2);
    const changed = applyToOne(back.library, "fixture", (w) => ({ ...w, guestsTarget: 10 }));
    assert.equal(changed.weddings.find((w) => w.id === "fixture")?.guestsTarget, 10);
    assert.equal(changed.weddings.find((w) => w.id !== "fixture")?.guestsTarget, 120);
  });

  it("comprend les intentions de la capsule et journalise un cycle dédupliqué", () => {
    const w = fixture();
    const intent = parseIntent("Nous souhaitons inviter 20 personnes supplémentaires.", w);
    assert.equal(intent.kind, "simulate");
    if (intent.kind !== "simulate") return;
    assert.equal(intent.hypothesis.type === "guests" && intent.hypothesis.value, 100);
    const budget = parseIntent("Comment réduire notre budget de 3 000 € ?", w);
    assert.equal(budget.kind, "simulate");
    const created = genesis("Mariage intime de 60 invités à Lyon, budget 15 000 euros.");
    assert.equal(created.fields.find((f) => f.key === "guests")?.status, "confirmé");
    assert.equal(created.scenarios.length, 3);
    const cycle = buildCycle(w, simulate(w, { type: "guests", value: 100 }).draft, "test");
    const keys = cycle.map((line) => line.step + line.detail);
    assert.equal(new Set(keys).size, keys.length);
    assert.equal(cycle[0]?.step, "observer");
    assert.equal(cycle.at(-1)?.step, "memoriser");
  });

  it("garde les nominations historiques sans exiger un titulaire", () => {
    const w = demoWedding();
    const seats = roleSeats(w);
    assert.equal(seats.find((seat) => seat.id === "secretariat")?.holder, "");
    assert.equal(seats.find((seat) => seat.id === "tresorerie")?.holder, "Camille");
    const report = assess(w);
    assert.equal(report.alerts.some((alert) => alert.id === "role-secretariat"), false);
    assert.equal(report.alerts.some((alert) => alert.id === "roles-commissions"), false);
    const other = fixture({ roles: [{ id: "secretariat", holder: "Inès" }] });
    assert.equal(roleSeats(other).find((seat) => seat.id === "secretariat")?.holder, "Inès");
    assert.equal(roleSeats(w).find((seat) => seat.id === "secretariat")?.holder, "");
  });

  it("note l’acceptation ou le refus d’une participation sans écrire au prestataire", () => {
    const w = demoWedding();
    assert.ok(assess(w).alerts.some((alert) => alert.id === "vendor-replies"));
    const accepted = replyToVendor(w, "v2", "acceptée");
    assert.equal(accepted.vendors.find((vendor) => vendor.id === "v2")?.status, "confirmé");
    assert.equal(accepted.vendors.find((vendor) => vendor.id === "v2")?.suggestion?.reply, "acceptée");
    assert.equal(w.vendors.find((vendor) => vendor.id === "v2")?.status, "option");
    const refused = replyToVendor(w, "v4", "refusée");
    assert.equal(refused.vendors.find((vendor) => vendor.id === "v4")?.status, "manquant");
    assert.equal(refused.vendors.find((vendor) => vendor.id === "v4")?.suggestion?.reply, "refusée");
    assert.equal(refused.vendors.find((vendor) => vendor.id === "v4")?.name, "À choisir");
    const named = replyToVendor(w, "v4", "acceptée");
    assert.equal(named.vendors.find((vendor) => vendor.id === "v4")?.name, "Atelier Branche");
    assert.equal(named.vendors.find((vendor) => vendor.id === "v4")?.status, "confirmé");
    assert.equal(replyToVendor(named, "v4", "refusée").vendors.find((vendor) => vendor.id === "v4")?.status, "confirmé");
  });
});
