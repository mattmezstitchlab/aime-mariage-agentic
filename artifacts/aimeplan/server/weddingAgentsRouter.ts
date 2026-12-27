import { TRPCError } from "@trpc/server";
import { adminProcedure, router } from "./_core/trpc";
import { runWeddingFleet, weddingSnapshotSchema } from "./weddingAgents";

export const weddingAgentsRouter = router({
  run: adminProcedure.input(weddingSnapshotSchema).mutation(async ({ input }) => {
    try {
      return await runWeddingFleet(input);
    } catch (error) {
      // Do not leak upstream response bodies, project data, credentials or internal diagnostics.
      console.warn("[AIME agents] Analysis failed");
      throw new TRPCError({ code: "SERVICE_UNAVAILABLE", message: "L’analyse IA est momentanément indisponible." });
    }
  }),
});
