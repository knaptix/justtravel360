import { describe, expect, it } from "vitest";

import { newsletterSubscriptionSchema } from "@/lib/newsletter-schema";

describe("newsletter subscription input", () => {
  it("trims and normalizes a valid address", () => {
    expect(newsletterSubscriptionSchema.parse({ email: " Traveler@Example.com " })).toEqual({
      email: "traveler@example.com",
    });
  });

  it("rejects malformed or overlong addresses", () => {
    expect(newsletterSubscriptionSchema.safeParse({ email: "not-an-email" }).success).toBe(false);
    expect(
      newsletterSubscriptionSchema.safeParse({ email: `${"a".repeat(250)}@example.com` }).success,
    ).toBe(false);
  });
});