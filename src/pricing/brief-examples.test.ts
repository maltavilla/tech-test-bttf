import { describe, expect, it } from "vitest";
import { computePrice } from "./compute-price";
import { parseCart } from "./parse-cart";

// The five examples of the brief, typed as the brief writes them.
describe("the brief's examples", () => {
  it.each([
    [
      ["Back to the Future 1", "Back to the Future 2", "Back to the Future 3"],
      3600,
    ],
    [["Back to the Future 1", "Back to the Future 3"], 2700],
    [["Back to the Future 1"], 1500],
    [
      [
        "Back to the Future 1",
        "Back to the Future 2",
        "Back to the Future 3",
        "Back to the Future 2",
      ],
      4800,
    ],
    [
      [
        "Back to the Future 1",
        "Back to the Future 2",
        "Back to the Future 3",
        "La chèvre",
      ],
      5600,
    ],
  ])("prices %j at %i cents", (titles, total) => {
    expect(computePrice(parseCart(titles.join("\n"))).total).toBe(total);
  });
});
