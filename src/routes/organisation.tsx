import { createFileRoute } from "@tanstack/react-router";
import { Frame } from "@/components/aime/Frame";

export const Route = createFileRoute("/organisation")({
  component: () => <Frame view="organisation" />,
});
