import { describe, expect, it, vi } from "vitest";
import type { Movie } from "./catalog";
import { computePrice } from "./compute-price";

// At 15 € the discount is always a whole number of cents. Rounding only
// shows with another price: here the saga DVD costs 12,99 €.
vi.mock("./catalog", async (importOriginal) => {
  const catalog = await importOriginal<typeof import("./catalog")>();
  return { ...catalog, SAGA_DVD_PRICE: catalog.cents(1299) };
});

const episodes = (numbers: number[]): Movie[] =>
  numbers.map((number) => ({ kind: "saga", episode: number }));

describe("discount rounding, with a saga DVD at 12,99 €", () => {
  it.each([
    // 10% of 25,98 € is 259.8 cents.
    [[1, 2], 260],
    // 20% of 38,97 € is 779.4 cents.
    [[1, 2, 3], 779],
  ])(
    "rounds the discount on episodes %j to the nearest cent",
    (numbers, discount) => {
      expect(computePrice(episodes(numbers)).discount).toBe(discount);
    },
  );

  it("rounds half a cent up, in favor of the customer", () => {
    // 10% of 64,95 € is 649.5 cents.
    expect(computePrice(episodes([1, 1, 1, 1, 2])).discount).toBe(650);
  });
});
