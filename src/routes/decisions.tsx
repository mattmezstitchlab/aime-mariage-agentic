import { createFileRoute } from "@tanstack/react-router";
import { Frame } from "@/components/aime/Frame";

export const Route = createFileRoute("/decisions")({
  component: () => <Frame view="decisions" />,
});
