import { createFileRoute } from "@tanstack/react-router";
import { Frame } from "@/components/aime/Frame";

export const Route = createFileRoute("/vie-civile")({
  component: () => <Frame view="civile" />,
});
