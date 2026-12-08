import { describe, expect, it } from "vitest";

import {
  getTravelAssistantAnswer,
  listTravelPreferences,
  recordTravelPreference,
  travelAssistantFallback,
  updateTravelPreferences,
} from "@/lib/travel-assistant";

describe("local travel assistant", () => {
  it("explains that the ₹4,999 option is an enquiry, not checkout", () => {
    const answer = getTravelAssistantAnswer("How does the ₹4,999 booking option work?");

    expect(answer).toContain("₹4,999");
    expect(answer).toContain("not an online checkout");
  });

  it("only lists destinations already shown on the website", () => {
    const answer = getTravelAssistantAnswer("Where can I travel next?");

    expect(answer).toContain("Spiti Valley, Kerala, Rajasthan, and Bhutan");
    expect(answer).not.toContain("Goa");
  });

  it("does not claim availability for the featured trips", () => {
    const answer = getTravelAssistantAnswer("What trips are currently available?");

    expect(answer).toContain("Dates and availability are not listed here");
  });

  it("hands unknown questions to the travel team using the requested response", () => {
    expect(getTravelAssistantAnswer("What is the weather next August?")).toBe(travelAssistantFallback);
    expect(travelAssistantFallback).toBe(
      "Let me connect you with our travel team so they can help you with the right information.",
    );
  });

  it("recognises group travel without inventing schedules or capacity", () => {
    const answer = getTravelAssistantAnswer("Do you organise group travel?");

    expect(answer).toContain("group travel");
    expect(answer).toContain("confirm the current possibilities");
  });

  it("collects destination, dates, departure city and group size from a message", () => {
    const preferences = updateTravelPreferences("Spiti Valley in June 2027, from Mumbai, 4 travellers");

    expect(preferences).toEqual({
      destination: "Spiti Valley",
      travelDates: "June 2027",
      departureCity: "Mumbai",
      travellerCount: "4 travellers",
    });
    expect(listTravelPreferences(preferences)).toEqual([
      "Destination: Spiti Valley",
      "Dates: June 2027",
      "Departing from: Mumbai",
      "Travellers: 4 travellers",
    ]);
  });

  it("records prompted values in the in-memory conversation state", () => {
    const next = recordTravelPreference("departureCity", "  New   Delhi  ", { destination: "Kerala" });

    expect(next).toEqual({ destination: "Kerala", departureCity: "New Delhi" });
  });
});