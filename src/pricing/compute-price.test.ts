import { describe, expect, it } from "vitest";
import { computeDiscount, computePrice } from "./compute-price";
import { cents, type Movie } from "./catalog";

const episode = (number: number): Movie => ({ kind: "saga", episode: number });
const otherMovie = (title: string): Movie => ({ kind: "other", title });

describe("computePrice", () => {
  it("charges 15 € for a single saga DVD", () => {
    expect(computePrice([episode(1)]).total).toBe(1500);
  });

  it("applies 10% to all saga DVDs when 2 different episodes are in the cart", () => {
    expect(computePrice([episode(1), episode(3)]).total).toBe(2700);
  });

  it("applies 20% to all saga DVDs when the 3 episodes are in the cart", () => {
    expect(computePrice([episode(1), episode(2), episode(3)]).total).toBe(3600);
  });

  it("applies the discount to duplicate episodes too", () => {
    const cart = [episode(1), episode(2), episode(3), episode(2)];

    expect(computePrice(cart).total).toBe(4800);
  });

  it("charges other movies 20 € each, without discount", () => {
    const cart = [episode(1), episode(2), episode(3), otherMovie("La chèvre")];

    expect(computePrice(cart).total).toBe(5600);
  });

  it("returns 0 for an empty cart", () => {
    expect(computePrice([]).total).toBe(0);
  });

  it("charges 20 € per movie when the cart has only other movies", () => {
    const cart = [otherMovie("La chèvre"), otherMovie("Les Visiteurs")];

    expect(computePrice(cart).total).toBe(4000);
  });

  it("gives no discount for two copies of the same episode", () => {
    expect(computePrice([episode(1), episode(1)]).total).toBe(3000);
  });

  it("counts an episode only once when choosing the discount", () => {
    expect(computePrice([episode(1), episode(1), episode(2)]).total).toBe(4050);
  });

  it("applies 20% when each of the 3 episodes is bought twice", () => {
    const cart = [1, 2, 3, 1, 2, 3].map(episode);

    expect(computePrice(cart).total).toBe(7200);
  });

  it("details the saga subtotal, the discount and the other movies", () => {
    const cart = [episode(1), episode(2), episode(3), otherMovie("La chèvre")];

    expect(computePrice(cart)).toMatchObject({
      sagaSubtotal: 4500,
      discountPercent: 20,
      discount: 900,
      otherMoviesSubtotal: 2000,
      total: 5600,
    });
  });

  it("gives each line of the cart its price before discount", () => {
    const cart = [episode(2), otherMovie("La chèvre"), episode(3)];

    expect(computePrice(cart).lines).toEqual([
      { movie: episode(2), price: 1500 },
      { movie: otherMovie("La chèvre"), price: 2000 },
      { movie: episode(3), price: 1500 },
    ]);
  });
});

describe("computeDiscount", () => {
  it("rounds a discount that is not a whole number of cents to the nearest cent", () => {
    // 10% of two DVDs at €12.99 is 259.8 cents.
    expect(computeDiscount(cents(2598), 10)).toBe(260);
  });

  it("rounds half a cent up, in favor of the customer", () => {
    expect(computeDiscount(cents(1005), 10)).toBe(101);
  });
});
