import { z } from "zod";

export const newsletterSubscriptionSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Enter a valid email address")
    .max(254, "Email addresses must be 254 characters or fewer")
    .transform((email) => email.toLowerCase()),
});

export type NewsletterSubscription = z.infer<typeof newsletterSubscriptionSchema>;