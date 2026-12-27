import { createFileRoute } from "@tanstack/react-router";
import { Frame } from "@/components/aime/Frame";

export const Route = createFileRoute("/manifeste")({
  component: () => <Frame view="manifeste" />,
});
