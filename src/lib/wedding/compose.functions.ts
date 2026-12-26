import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { deterministicCreation } from "./engine.ts";
import type { Proposal } from "./types.ts";

const Input = z.object({
  consent: z.literal(true),
  kind: z.string().trim().min(1).max(40),
  brief: z.string().trim().min(1).max(1600),
  context: z.string().max(1600),
});

const ProposalShape = z.object({
  title: z.string().min(1).max(160),
  body: z.string().min(1).max(1200),
  palette: z.string().min(1).max(180),
  constraints: z.array(z.string().max(240)).max(6),
});

function localProposal(kind: string, brief: string, context: string): Proposal {
  return deterministicCreation(kind, brief, {
    title: "Mariage",
    vision: context,
    accessibility: /access|pmr|fauteuil/i.test(context),
    outdoor: /ext[eé]rieur/i.test(context),
    planB: "",
    weatherRisk: "aucun",
    budgetEnvelope: 1,
    expenses: [],
    guestsTarget: 1,
    tableSize: 8,
    dateISO: "2027-01-01",
    dateLabel: "",
    place: "",
    venueCapacity: 1,
    ceremonyStart: "16:00",
    curfew: "01:00",
    potGoal: 0,
    potCollected: 0,
    tasks: [],
    decisions: [],
    parties: [],
    tables: [],
    vendors: [],
    contracts: [],
    logistics: [],
    music: [],
    messages: [],
    souvenirs: [],
    timeline: [],
    creations: [],
    journal: [],
    calcLog: [],
    lastEffect: null,
    id: "local",
  });
}

export const composeCreation = createServerFn({ method: "POST" })
  .validator((input: unknown) => Input.parse(input))
  .handler(async ({ data }) => {
    const proposal = localProposal(data.kind, data.brief, data.context);
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) {
      return {
        ok: false as const,
        source: "unavailable" as const,
        proposal,
        message: "Le service génératif est indisponible. La proposition locale reste utilisable.",
      };
    }
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20_000);
    try {
      const response = await fetch("https://api.x.ai/v1/chat/completions", {
        method: "POST",
        redirect: "error",
        signal: controller.signal,
        headers: { "content-type": "application/json", authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({
          model: "grok-4.5",
          max_tokens: 500,
          temperature: 0.4,
          response_format: { type: "json_object" },
          messages: [
            {
              role: "system",
              content:
                "Tu aides des mariés en français, avec sobriété. Tu ne réserves, ne paies et ne contactes personne. Réponds uniquement en JSON : {title, body, palette, constraints: string[]}. Reste concret et court. Si le contexte signale un dépassement, dis-le dans constraints.",
            },
            { role: "user", content: JSON.stringify({ kind: data.kind, brief: data.brief, context: data.context }) },
          ],
        }),
      });
      if (!response.ok) {
        return { ok: false as const, source: "unavailable" as const, proposal, message: "L’analyse n’a pas abouti. Vos données n’ont pas été modifiées." };
      }
      const raw = await response.text();
      if (raw.length > 20_000) {
        return { ok: false as const, source: "invalid" as const, proposal, message: "Réponse trop longue, ignorée. Proposition locale conservée." };
      }
      const envelope = JSON.parse(raw) as { choices?: { message?: { content?: unknown } }[] };
      const content = envelope.choices?.[0]?.message?.content;
      const parsed = ProposalShape.safeParse(typeof content === "string" ? JSON.parse(content) : content);
      if (!parsed.success) {
        return { ok: false as const, source: "invalid" as const, proposal, message: "Réponse non conforme. Proposition locale conservée." };
      }
      return {
        ok: true as const,
        source: "model" as const,
        proposal: { kind: data.kind, ...parsed.data },
        message: "Proposition rédigée. Rien n’est appliqué tant que vous ne la retenez pas.",
      };
    } catch {
      return { ok: false as const, source: "unavailable" as const, proposal, message: "Le service génératif n’a pas répondu. Proposition locale conservée." };
    } finally {
      clearTimeout(timeout);
    }
  });
