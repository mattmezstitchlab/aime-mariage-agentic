import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { GLYPHS } from "../design/glyphs.ts";
import { choiceFrom, foyer, hardship, storyEntry } from "./inclusion.ts";
import { OPS } from "./ops.ts";
import { supervisionText } from "./foundation.ts";
import { demoWedding } from "./seed.ts";

describe("inclusion", () => {
  it("ne prend pas le silence pour un accord", () => {
    for (const input of [{ silence: true }, { gaze: true }, { breath: true }, { assisted: true }, {}]) {
      const result = choiceFrom(input);
      assert.equal(result.consent, false);
      assert.equal(result.signed, false);
      assert.equal(result.phrase, null);
    }
    const yes = choiceFrom({ phrase: "OUI" });
    assert.equal(yes.signed, false);
    assert.equal(yes.phrase, "OUI");
  });

  it("ne calcule aucune part du gîte", () => {
    const file = foyer("mariage");
    const blob = JSON.stringify(file);
    assert.equal(file.share, null);
    assert.equal(file.claim, null);
    assert.equal(/\d+\s?%/.test(blob), false);
    assert.match(file.notCalculated, /Aucune part/);
    assert.equal(hardship().promise, false);
    assert.equal(hardship().eligibility, null);
  });

  it("n’inscrit pas un score ni un réglage dans la supervision", () => {
    const entry = storyEntry("souvenir", "Un dimanche au chantier.", "lea");
    assert.equal(entry.score, null);
    const text = supervisionText(demoWedding());
    assert.equal(text.includes("dimanche"), false);
    const ids = ["universelle", "caa", "volonte", "logement", "precarite", "orientation"];
    for (const id of ids) {
      assert.ok(OPS.some((agent) => agent.id === id), id);
      assert.ok(GLYPHS[id], id);
    }
  });
});
