import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { GLYPHS } from "../design/glyphs.ts";
import { OPS, survey } from "./ops.ts";
import { askConsult, civilOf, exportDossier, grantShare, regimeStatement, revokeShare, sourceUsable, visibleCivil, withRegime, writePrivate, LAW } from "./civil.ts";
import { demoWedding } from "./seed.ts";
import type { LawEntry } from "./civil.ts";

describe("vie civile", () => {
  it("isole une demande privée du conjoint, du président et du journal", () => {
    const wedding = demoWedding();
    const noted = writePrivate(wedding, "a", "Je prépare une consultation seule.");
    const asked = askConsult(noted, "a", true);
    assert.equal(visibleCivil(civilOf(asked), "a").consult?.violence, true);
    assert.equal(visibleCivil(civilOf(asked), "b").consult, null);
    assert.equal(visibleCivil(civilOf(asked), "b").notes.length, 0);
    assert.equal(visibleCivil(civilOf(asked), "president").notes.length, 0);
    assert.equal(visibleCivil(civilOf(asked), "agent").consult, null);
    assert.equal(asked.journal.length, wedding.journal.length);
    assert.equal(JSON.stringify(asked.journal).includes("consultation seule"), false);
    assert.equal(survey(asked).find((agent) => agent.id === "separation")?.result.includes("consultation seule"), false);
    const other = demoWedding();
    other.id = "autre";
    assert.equal(other.civil, undefined);
    assert.equal(asked.id, wedding.id);
  });

  it("partage une note puis la retire", () => {
    let wedding = writePrivate(demoWedding(), "a", "Note à partager.");
    assert.equal(visibleCivil(civilOf(wedding), "b").notes.length, 0);
    wedding = grantShare(wedding, "a", "notes");
    assert.equal(visibleCivil(civilOf(wedding), "b").notes[0], "Note à partager.");
    const share = civilOf(wedding).shares[0];
    wedding = revokeShare(wedding, share.id);
    assert.equal(visibleCivil(civilOf(wedding), "b").notes.length, 0);
  });

  it("n’exporte qu’un dossier préparatoire et suspend une fiche périmée", () => {
    const text = exportDossier(withRegime(demoWedding(), "separation"));
    assert.match(text, /PRÉPARATOIRE/);
    assert.equal(/acte authentique|déposé en mairie/i.test(text), false);
    assert.match(regimeStatement("separation").text, /notaire/i);
    const stale: LawEntry = { ...LAW[0], pageVerified: "2020-01-01", sourceKind: "fiche" };
    assert.equal(sourceUsable(stale, "2026-12-27"), false);
    assert.equal(sourceUsable(LAW[0], "2026-12-27"), true);
  });

  it("associe un pictogramme à chaque agent du moteur", () => {
    for (const agent of OPS) assert.ok(GLYPHS[agent.id], agent.id);
    assert.equal(OPS.filter((agent) => agent.pole === "civil").length, 12);
  });
});
