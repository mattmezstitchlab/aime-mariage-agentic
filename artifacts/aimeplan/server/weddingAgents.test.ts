import { describe, expect, it } from "vitest";
import { runSpecialists, weddingSnapshotSchema } from "./weddingAgents";

const sample = weddingSnapshotSchema.parse({
  couple: "Camille & Gabriel", date: "19 septembre 2027", place: "Domaine des Tilleuls", guests: 120, budget: 26_000,
  note: "Prévoir une solution de repli pour les personnes à mobilité réduite.",
  expenses: [{ name: "Lieu", planned: 27_000, committed: 6_800, note: "Devis" }],
  tasks: [{ title: "Valider le menu", category: "Réception", due: "12 juin 2027", owner: "Camille", done: false }],
  decisions: [{ title: "Choisir le menu", category: "Traiteur", date: "12 juin", status: "À trancher", context: "Deux choix", options: "A · B" }],
});

describe("spécialistes AIME", () => {
  it("relie les écarts budgétaires aux preuves fournies", () => {
    const budget = runSpecialists(sample).find(agent => agent.name === "Budget")!;
    expect(budget.finding).toContain("dépasse");
    expect(budget.evidence).toContain("27 000");
  });
  it("remonte les tâches et décisions ouvertes sans les modifier", () => {
    const results = runSpecialists(sample);
    expect(results.find(agent => agent.name === "Planning")?.evidence).toContain("Valider le menu");
    expect(results.find(agent => agent.name === "Décisions")?.evidence).toContain("Choisir le menu");
  });
  it("préserve un besoin d’accessibilité dans le spécialiste Mémoire", () => {
    const memory = runSpecialists(sample).find(agent => agent.name === "Mémoire")!;
    expect(memory.finding).toContain("accessibilité");
    expect(memory.suggestion).toContain("accessibilité");
  });
});
