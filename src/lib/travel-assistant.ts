import { bookingPriceDisplay } from "@/lib/justtravel360";

export const travelAssistantWelcome =
  "Hey there! Planning your next adventure? I'm your travel assistant. Tell me what kind of journey you're dreaming about, and I'll help you get started.";

export const travelAssistantFallback =
  "Let me connect you with our travel team so they can help you with the right information.";

export const travelAssistantQuickQuestions = [
  "Where can I travel next?",
  "What trips are currently available?",
  `How does the ${bookingPriceDisplay} booking option work?`,
  "Can I customise my trip?",
  "Do you organise group travel?",
  "How can I speak with a travel expert?",
] as const;

export type TravelPreferenceField =
  | "destination"
  | "travelDates"
  | "departureCity"
  | "travellerCount";

export type TravelPreferences = Partial<Record<TravelPreferenceField, string>>;

const monthPattern =
  "jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?";

export function getTravelAssistantAnswer(input: string): string {
  const text = input.toLowerCase().replace(/[’']/g, "'").trim();

  if (/\b(expert|human|travel team|speak to|talk to|contact|phone|call)\b/.test(text)) {
    return "You can reach the travel team directly on WhatsApp at +91 70396 73096. I can include the trip details you share in your message.";
  }

  if (/\b(group|groups|friends|family trip|team trip)\b/.test(text)) {
    return "Yes, the site supports enquiries about group travel. Message the team with your destination, dates, and group size; they can confirm the current possibilities.";
  }

  if (/\b(customi[sz]|tailor|personaliz|made[- ]to[- ]measure|bespoke)\w*\b/.test(text)) {
    return "Yes, you can start a customised-trip enquiry. Share your destination, dates, departure city, and traveller count so the team can discuss what may suit you.";
  }

  if (/\b(4[,.]?999|booking option|book(?:ing)? price|online checkout|checkout|deposit)\b/.test(text)) {
    return `The ${bookingPriceDisplay} option starts an enquiry; it is not an online checkout. Message the travel team to discuss the details and next steps.`;
  }

  if (/\b(current|available|upcoming|trip dates|journeys|trips|itinerar)\b/.test(text)) {
    return "The journeys currently featured on the site are Spiti Valley, Kerala, and Bhutan. Dates and availability are not listed here, so please ask the travel team to confirm.";
  }

  if (/\b(where|destination|destinations|place|places|travel next|go next|explore next)\b/.test(text)) {
    return "Featured destinations on the site include Spiti Valley, Kerala, Rajasthan, and Bhutan. Tell me what kind of landscape or pace you enjoy, and I can help you choose where to start.";
  }

  return travelAssistantFallback;
}

export function recordTravelPreference(
  field: TravelPreferenceField,
  value: string,
  current: TravelPreferences = {},
): TravelPreferences {
  const cleanValue = value.trim().replace(/\s+/g, " ");
  if (!cleanValue) return current;

  if (field === "travellerCount") {
    const number = cleanValue.match(/\b(\d{1,2})\b/);
    const wordNumber = cleanValue.match(/\b(one|two|three|four|five|six|seven|eight|nine|ten)\b/i);
    const count = number?.[1] ?? wordNumber?.[1]?.toLowerCase();
    const normalized = count ? `${count} traveller${count === "1" || count === "one" ? "" : "s"}` : cleanValue;
    return { ...current, travellerCount: normalized };
  }

  return { ...current, [field]: cleanValue };
}

export function updateTravelPreferences(
  input: string,
  current: TravelPreferences = {},
): TravelPreferences {
  const text = input.trim();
  let next = current;
  const lower = text.toLowerCase();
  const knownDestination = ["Spiti Valley", "Kerala", "Rajasthan", "Bhutan"].find((place) =>
    lower.includes(place.toLowerCase()),
  );

  if (knownDestination) {
    next = recordTravelPreference("destination", knownDestination, next);
  } else {
    const destinationMatch = text.match(
      /\b(?:destination|travell?ing to|heading to|trip to|go to)\s*[:=-]?\s*([^,.!?;]+)/i,
    );
    const customDestination = destinationMatch?.[1]
      ?.split(/\b(?:in|during|from|for|with|and)\b/i)[0]
      ?.trim();
    if (customDestination) {
      next = recordTravelPreference("destination", customDestination, next);
    }
  }

  const dateMatch = text.match(
    new RegExp(
      `\\b(?:${monthPattern})\\b(?:\\s+(?!\\d)\\d{1,2}(?:st|nd|rd|th)?)?(?:\\s*(?:to|through|-)\\s*(?:(?:${monthPattern})\\s*)?(?!\\d)\\d{1,2}(?:st|nd|rd|th)?)?(?:,?\\s+\\d{4})?|\\b\\d{1,2}[/-]\\d{1,2}(?:[/-]\\d{2,4})?|\\b(?:this|next)\\s+(?:week|weekend|month|summer|winter)\\b`,
      "i",
    ),
  );
  if (dateMatch?.[0]) next = recordTravelPreference("travelDates", dateMatch[0], next);

  const departureMatch = text.match(/\bfrom\s+([a-z][a-z\s-]{1,35})/i);
  const departureCity = departureMatch?.[1]
    ?.split(/\b(?:to|with|for|and|travell?ers?|in|during|on)\b/i)[0]
    ?.replace(/[,;.!?]+$/, "")
    ?.trim();
  if (departureCity) next = recordTravelPreference("departureCity", departureCity, next);

  const countMatch = text.match(/\b(\d{1,2}|one|two|three|four|five|six|seven|eight|nine|ten)\s+(?:travell?ers?|people|persons?|adults?|of us)\b/i)
    ?? text.match(/\bfamily of\s+(\d{1,2})\b/i)
    ?? (/(\bsolo\b|\balone\b)/i.test(text) ? ["", "1"] : null);
  if (countMatch?.[1]) next = recordTravelPreference("travellerCount", countMatch[1], next);

  return next;
}

export function listTravelPreferences(preferences: TravelPreferences): string[] {
  const labels: Record<TravelPreferenceField, string> = {
    destination: "Destination",
    travelDates: "Dates",
    departureCity: "Departing from",
    travellerCount: "Travellers",
  };

  return (Object.keys(labels) as TravelPreferenceField[])
    .filter((field) => Boolean(preferences[field]))
    .map((field) => `${labels[field]}: ${preferences[field]}`);
}