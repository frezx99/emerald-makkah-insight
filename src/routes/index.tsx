import { createFileRoute } from "@tanstack/react-router";
import MakkahTwinDashboard from "@/components/MakkahTwinDashboard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Makkah Twin — Digital Twin Command Center" },
      { name: "description", content: "AI-powered Digital Twin platform for crowd management and proactive intelligence across Makkah." },
      { property: "og:title", content: "Makkah Twin — العقل الرقمي لمكة" },
      { property: "og:description", content: "Real-time crowd intelligence, predictive bottleneck detection, and dispatch coordination for the holy city." },
    ],
  }),
  component: () => <MakkahTwinDashboard />,
});
