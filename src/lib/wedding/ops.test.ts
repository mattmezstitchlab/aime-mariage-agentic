import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { applyHypothesis } from "./engine.ts";
import { OPS, agentsFor, cooperate, rehearse, rehearseMany, survey } from "./ops.ts";
import { demoWedding } from "./seed.ts";

describe("flotte opérationnelle", () => {
  it("couvre chaque spécialité par une logique, sans poste à pourvoir", () => {
    const ids = new Set(OPS.map((agent) => agent.id));
    for (const id of ["budget", "planning", "decisions", "memoire", "direction", "secretariat", "tresorerie", "coordination", "planner", "invites", "ceremonie", "reception", "traiteur", "placement", "decoration", "art", "musique", "communication", "logistique", "transport", "hebergement", "photo", "souvenirs", "vigilance", "accessibilite", "imprevus", "engagements", "cagnotte", "prestataires", "comptabilite", "facturation", "devis", "echeanciers", "relances", "rapprochement", "rh", "spectacle", "guso", "paie", "contrats", "fiscalite", "assurances", "conformite", "donnees", "controle", "etatcivil", "administration", "notariat", "regimes", "patrimoine", "droits", "protection", "assistance", "mediation", "separation", "succession", "veille"]) {
      assert.equal(ids.has(id), true, id);
    }
    const agents = survey(demoWedding());
    assert.equal(agents.length, OPS.length);
    assert.equal(agents.some((agent) => /titulaire|à pourvoir|pourvu/i.test(agent.result + agent.next)), false);
    assert.equal(new Set(agents.map((agent) => agent.id)).size, agents.length);
  });

  it("relit vingt invités de plus sans écrire ni réserver", () => {
    const wedding = demoWedding();
    const draft = applyHypothesis(wedding, { type: "guests", value: wedding.guestsTarget + 20 });
    const brief = cooperate(wedding, draft, "invites");
    assert.match(brief.headline, /Aucun|Aucune/);
    assert.equal(brief.agents.some((agent) => agent.id === "invites"), true);
    assert.equal(brief.agents.some((agent) => agent.id === "placement"), true);
    assert.equal(brief.agents.some((agent) => agent.id === "traiteur"), true);
    assert.equal(brief.agents.some((agent) => agent.id === "budget"), true);
    assert.equal(new Set(brief.agents.map((agent) => agent.id)).size, brief.agents.length);
    assert.equal(agentsFor("invites").length, brief.agents.length);
    assert.equal(wedding.guestsTarget, demoWedding().guestsTarget);
  });

  it("répète douze mois, puis dix et cent mariages isolés", () => {
    const one = rehearse(demoWedding());
    assert.equal(one.steps, 12);
    assert.equal(one.errors, 0);
    assert.equal(one.finalGuests, demoWedding().guestsTarget + 40);
    assert.ok(one.blocked > 0);
    assert.ok(one.auto > 0);
    const source = demoWedding();
    const ten = rehearseMany(10, source);
    const hundred = rehearseMany(100, source);
    assert.equal(ten.rehearsals.length, 10);
    assert.equal(hundred.rehearsals.length, 100);
    assert.equal(hundred.rehearsals.every((item) => item.errors === 0), true);
    assert.equal(source.guestsTarget, demoWedding().guestsTarget);
    assert.equal(source.id, demoWedding().id);
    assert.ok(hundred.milliseconds > 0);
    assert.ok(ten.milliseconds > 0);
  });
});
