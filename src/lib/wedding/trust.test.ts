import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { GLYPHS } from "../design/glyphs.ts";
import { OPS } from "./ops.ts";
import { CLAIMS, auditFleet, claim, explain, scienceSays, vendorTruth } from "./trust.ts";
import { demoWedding } from "./seed.ts";

describe("confiance", () => {
  it("refuse le statut vérifié sans preuve", () => {
    const loose = claim({ ...CLAIMS[1], qual: "verifie" });
    assert.equal(loose.qual, "declare");
    assert.equal(CLAIMS[0].qual, "verifie");
    assert.match(scienceSays(), /ne dit rien/);
  });

  it("ne compte pas les fiches comme des agents autonomes", () => {
    const audit = auditFleet(OPS);
    assert.equal(audit.generative, 0);
    assert.ok(audit.registered > audit.deterministic);
    assert.equal(explain(CLAIMS[0]).some((line) => line.includes("Note secrète")), false);
  });

  it("laisse un prestataire au statut déclaré", () => {
    const vendor = demoWedding().vendors[0];
    const truth = vendorTruth(vendor);
    assert.equal(truth.verified, false);
    assert.equal(truth.identity, "declaree");
    for (const agent of OPS) assert.ok(GLYPHS[agent.id], agent.id);
    assert.ok(GLYPHS.beaute && GLYPHS.artisanat && GLYPHS.traiteur && GLYPHS.reception);
  });
});
