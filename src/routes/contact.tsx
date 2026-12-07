import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/justtravel360/TravelPages";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact JUSTTRAVEL360 | Plan Your Next Journey" },
      { name: "description", content: "Talk to JUSTTRAVEL360 about your next journey, group travel, booking assistance or customised trips." },
      { property: "og:title", content: "Contact JUSTTRAVEL360 | Plan Your Next Journey" },
      { property: "og:description", content: "Talk to JUSTTRAVEL360 about your next journey, group travel, booking assistance or customised trips." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});