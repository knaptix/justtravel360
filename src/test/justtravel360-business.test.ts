import { describe, expect, it } from "vitest";

import { bookingPrice } from "@/lib/justtravel360";

describe("JUSTTRAVEL360 booking offer", () => {
  it("keeps the inquiry price at 4,999 rupees", () => {
    expect(bookingPrice).toBe(4999);
  });
});