import { createFileRoute } from "@tanstack/react-router";

import { OurStoryPage } from "@/components/justtravel360/TravelPages";

export const Route = createFileRoute("/our-story")({
  component: OurStoryPage,
  head: () => ({
    meta: [
      { title: "Our Story | JUSTTRAVEL360" },
      { name: "description", content: "Discover the JUSTTRAVEL360 philosophy: journeys built around experiences, connections and stories worth remembering." },
      { property: "og:title", content: "Our Story | JUSTTRAVEL360" },
      { property: "og:description", content: "Discover the JUSTTRAVEL360 philosophy: journeys built around experiences, connections and stories worth remembering." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});