import { createFileRoute } from "@tanstack/react-router";
import { Frame } from "@/components/aime/Frame";

export const Route = createFileRoute("/prestataires")({
  component: () => <Frame view="prestataires" />,
});
