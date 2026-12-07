import { createFileRoute } from "@tanstack/react-router";

import { TripsPage } from "@/components/justtravel360/TravelPages";

export const Route = createFileRoute("/trips")({
  component: TripsPage,
  head: () => ({
    meta: [
      { title: "JustTravel360 Trips | Curated Journeys" },
      { name: "description", content: "Explore curated JustTravel360 journeys and ask about group departures, weekend escapes and customised trips." },
      { property: "og:title", content: "JustTravel360 Trips | Curated Journeys" },
      { property: "og:description", content: "Explore curated JustTravel360 journeys and ask about group departures, weekend escapes and customised trips." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});