import { createFileRoute } from "@tanstack/react-router";

import { DestinationsPage } from "@/components/justtravel360/TravelPages";

export const Route = createFileRoute("/destinations")({
  component: DestinationsPage,
  head: () => ({
    meta: [
      { title: "Destinations | JUSTTRAVEL360" },
      { name: "description", content: "Explore places worth getting lost in, from the Himalaya and Kerala to Rajasthan and Bhutan." },
      { property: "og:title", content: "Destinations | JUSTTRAVEL360" },
      { property: "og:description", content: "Explore places worth getting lost in, from the Himalaya and Kerala to Rajasthan and Bhutan." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});