import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/justtravel360/TravelPages";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "JUSTTRAVEL360 | We build through travel" },
      { name: "description", content: "Discover curated destinations, meaningful experiences and journeys built around connection and stories worth remembering." },
      { property: "og:title", content: "JUSTTRAVEL360 | We build through travel" },
      { property: "og:description", content: "Discover curated destinations, meaningful experiences and journeys built around connection and stories worth remembering." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
