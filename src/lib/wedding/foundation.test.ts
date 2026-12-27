import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { writePrivate } from "./civil.ts";
import { ORIGIN, PRINCIPLES, acceptDraft, draftOf, endBond, explainChange, foresee, officialStatus, revise, supervisionText, blankBond } from "./foundation.ts";
import { OPS } from "./ops.ts";
import { GLYPHS } from "../design/glyphs.ts";
import { demoWedding } from "./seed.ts";

describe("pacte et protection", () => {
  it("sépare le récit, l’article et le vocabulaire", () => {
    assert.match(ORIGIN.science.statement, /147/);
    assert.match(ORIGIN.science.statement, /200 000/);
    assert.equal(ORIGIN.story.statement.includes("200 000"), false);
    assert.match(ORIGIN.vocabulary.title, /pas un résultat/);
  });

  it("n’invente pas une loi pour un principe éthique", () => {
    const ethical = PRINCIPLES.filter((item) => item.level === "ethique");
    assert.ok(ethical.length >= 8);
    for (const item of ethical) assert.equal(/article \d{3,}/i.test(item.rights + item.source), false);
    assert.equal(PRINCIPLES.length, 13);
  });

  it("refuse la médiation et la certitude quand une contrainte est indiquée", () => {
    const calm = foresee(demoWedding(), "separation", { violence: false });
    const danger = foresee(demoWedding(), "separation", { violence: true });
    assert.equal(danger.certain, false);
    assert.match(danger.solutions.join(" "), /Ne pas proposer de médiation/);
    assert.match(danger.solutions.join(" "), /Ne pas proposer de maintenir/);
    assert.equal(calm.solutions.join(" ").includes("médiation"), false);
    const income = foresee(demoWedding(), "revenus");
    assert.match(income.consequences, /n’est chiffré|pas/);
  });

  it("garde la supervision aveugle aux notes privées", () => {
    const wedding = writePrivate(demoWedding(), "a", "Note secrète de consultation.");
    const text = supervisionText(wedding);
    assert.equal(text.includes("Note secrète"), false);
    assert.match(text, /Aucune note privée/);
  });

  it("n’accepte pas une signature et explique une version", () => {
    let doc = draftOf("collaboration", ["A", "B"]);
    assert.equal(acceptDraft(doc).blocked?.includes("vide"), true);
    doc = { ...doc, object: "Préparer un atelier." };
    doc = acceptDraft(doc).doc;
    assert.equal(doc.status, "accepte");
    doc = revise(doc, "La durée passe de non écrite à six mois, dans l’outil.");
    assert.match(explainChange(doc), /six mois/);
    assert.match(explainChange(doc), /pas|ni une signature/);
    assert.equal(officialStatus("signe").allowed, false);
    const bond = endBond(blankBond("pme", "Image seulement.", [{ id: "a", name: "Nord" }, { id: "b", name: "Sud" }], true));
    assert.equal(bond.ended, true);
    assert.equal(bond.participants.length, 2);
  });

  it("donne un pictogramme aux agents de protection", () => {
    const agents = OPS.filter((agent) => agent.pole === "protection");
    assert.equal(agents.length, 13);
    assert.ok(agents.some((agent) => agent.id === "volonte"));
    for (const agent of agents) assert.ok(GLYPHS[agent.id], agent.id);
  });
});
