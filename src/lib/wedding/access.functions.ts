import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { decideAccess, type DemoAction, type DemoActor } from "./access.ts";
import { dailyScan } from "./money.ts";
import type { Wedding } from "./types.ts";

const Actor = z.enum(["president", "maries", "prestataire", "tresorier"]);
const Action = z.enum(["voir_dossier", "autoriser_suggestion", "repondre_mission", "accepter_devis", "encaisser_demo", "approuver_paie", "exporter", "arret_urgence", "accorder_acces"]);

export const authorizeDemo = createServerFn({ method: "POST" })
  .validator(
    z.object({
      channel: z.enum(["demo", "live"]),
      actor: Actor,
      action: Action,
      weddingId: z.string().min(1).max(80),
      actorWeddingId: z.string().max(80).optional(),
      providerId: z.string().max(80).optional(),
      missionProviderId: z.string().max(80).optional(),
      beneficiaryId: z.string().max(80).optional(),
    }),
  )
  .handler(async ({ data }) => {
    const mission = data.missionProviderId ? { providerId: data.missionProviderId, fictional: true as const, id: "check", role: "", state: "suggestion" as const, why: "", missing: [], priceCents: 0, model: "direct" as const, parts: [], installments: [], founder: false, history: [] } : null;
    return decideAccess({
      channel: data.channel,
      actor: data.actor as DemoActor,
      action: data.action as DemoAction,
      weddingId: data.weddingId,
      actorWeddingId: data.actorWeddingId,
      providerId: data.providerId,
      mission,
      beneficiaryId: data.beneficiaryId,
    });
  });

export const controlDay = createServerFn({ method: "POST" })
  .validator(
    z.object({
      channel: z.literal("demo"),
      today: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      weddings: z.array(z.custom<Wedding>()).max(6),
    }),
  )
  .handler(async ({ data }) => {
    return { findings: dailyScan(data.weddings, data.today), sent: false as const, reason: "Contrôle calculé. Aucune relance n’a été envoyée." };
  });
