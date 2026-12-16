import { describe, expect, it } from "vitest";
import { parseCart } from "./parse-cart";

describe("parseCart", () => {
  it("recognizes each saga episode by its title", () => {
    const cart =
      "Back to the Future 1\nBack to the Future 2\nBack to the Future 3";

    expect(parseCart(cart)).toEqual([
      { kind: "saga", episode: 1 },
      { kind: "saga", episode: 2 },
      { kind: "saga", episode: 3 },
    ]);
  });

  it("reads any other title as another movie", () => {
    expect(parseCart("La chèvre")).toEqual([
      { kind: "other", title: "La chèvre" },
    ]);
  });

  it("keeps one entry per line, duplicates included", () => {
    const cart = "Back to the Future 1\nBack to the Future 1";

    expect(parseCart(cart)).toEqual([
      { kind: "saga", episode: 1 },
      { kind: "saga", episode: 1 },
    ]);
  });

  it("returns an empty list for an empty cart", () => {
    expect(parseCart("")).toEqual([]);
  });

  it("ignores empty and blank lines", () => {
    const cart = "\nBack to the Future 1\n\n   \nLa chèvre\n";

    expect(parseCart(cart)).toEqual([
      { kind: "saga", episode: 1 },
      { kind: "other", title: "La chèvre" },
    ]);
  });

  it("ignores case in saga titles", () => {
    const cart = "back to the future 1\nBACK TO THE FUTURE 2";

    expect(parseCart(cart)).toEqual([
      { kind: "saga", episode: 1 },
      { kind: "saga", episode: 2 },
    ]);
  });

  it("ignores spaces at the start and end of a line", () => {
    expect(parseCart("   Back to the Future 1   ")).toEqual([
      { kind: "saga", episode: 1 },
    ]);
  });

  it("reads several spaces between words as one", () => {
    expect(parseCart("Back  to   the Future    1")).toEqual([
      { kind: "saga", episode: 1 },
    ]);
  });

  it("cleans up spaces in other movie titles too", () => {
    expect(parseCart("  La   chèvre ")).toEqual([
      { kind: "other", title: "La chèvre" },
    ]);
  });

  it("recognizes the BTTF short form", () => {
    expect(parseCart("BTTF 1\nBTTF 2\nBTTF 3")).toEqual([
      { kind: "saga", episode: 1 },
      { kind: "saga", episode: 2 },
      { kind: "saga", episode: 3 },
    ]);
  });

  it("recognizes the titles printed on the boxes", () => {
    const cart =
      "Back to the Future\nBack to the Future Part II\nBack to the Future Part III";

    expect(parseCart(cart)).toEqual([
      { kind: "saga", episode: 1 },
      { kind: "saga", episode: 2 },
      { kind: "saga", episode: 3 },
    ]);
  });

  it("recognizes episode numbers in Roman numerals", () => {
    expect(parseCart("Back to the Future II\nBTTF III")).toEqual([
      { kind: "saga", episode: 2 },
      { kind: "saga", episode: 3 },
    ]);
  });

  it("ignores punctuation in saga titles", () => {
    expect(parseCart("Back to the Future: Part II\nB.T.T.F. 3")).toEqual([
      { kind: "saga", episode: 2 },
      { kind: "saga", episode: 3 },
    ]);
  });

  it.each([
    "Back to the Futur 1",
    "Back to teh Future 2",
    "Back to the Future 4",
    "Back to the Future 12",
    "Coffret Back to the Future 1",
    "BTTF",
    "Retour vers le futur 2",
  ])("flags %j as a line to check", (title) => {
    expect(parseCart(title)).toEqual([{ kind: "lookalike", title }]);
  });

  it.each(["Back to School", "Le Retour du Jedi", "Futurama", "Bambi"])(
    "reads %j as another movie, without a flag",
    (title) => {
      expect(parseCart(title)).toEqual([{ kind: "other", title }]);
    },
  );
});
