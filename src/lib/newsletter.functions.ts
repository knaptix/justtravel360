import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";

import type { Database } from "@/integrations/supabase/types";
import { newsletterSubscriptionSchema } from "./newsletter-schema";

export const subscribeToNewsletter = createServerFn({ method: "POST" })
  .inputValidator((input) => newsletterSubscriptionSchema.parse(input))
  .handler(async ({ data }) => {
    const url = process.env["SUPABASE_URL"];
    const publishableKey = process.env["SUPABASE_PUBLISHABLE_KEY"];

    if (!url || !publishableKey) return { ok: false };

    const client = createClient<Database>(url, publishableKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
      global: {
        fetch: (input, init) => {
          const headers = new Headers(init?.headers);
          headers.set("apikey", publishableKey);

          if (
            publishableKey.startsWith("sb_") &&
            headers.get("Authorization") === `Bearer ${publishableKey}`
          ) {
            headers.delete("Authorization");
          }

          return fetch(input, { ...init, headers });
        },
      },
    });

    const { error } = await client
      .from("newsletter_subscribers")
      .insert({ email: data.email });

    if (error?.code === "23505") return { ok: true };
    if (error) return { ok: false };

    return { ok: true };
  });