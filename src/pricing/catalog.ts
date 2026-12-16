// Integer cents, never floats: see docs/decisions/0002-store-prices-in-cents.md.
// The brand keeps a plain number, such as an amount in euros, from being
// passed where cents are expected.
export type Cents = number & { readonly brand: "Cents" };

export function cents(amount: number): Cents {
  return amount as Cents;
}

// A lookalike resembles the saga without being a recognized title: it is
// charged as another movie and flagged for the seller to check.
export type Movie =
  | { kind: "saga"; episode: number }
  | { kind: "other"; title: string }
  | { kind: "lookalike"; title: string };

export const SAGA_TITLE = "Back to the Future";
// Usual short form of the saga's title, as in "BTTF 1".
export const SAGA_SHORT_TITLE = "BTTF";
// French title: not recognized, only flagged as a line to check.
export const SAGA_FRENCH_TITLE = "Retour vers le futur";
export const SAGA_EPISODES = [1, 2, 3];

export const SAGA_DVD_PRICE = cents(1500);
export const OTHER_MOVIE_PRICE = cents(2000);

// Discount on every saga DVD in the cart, by number of different episodes.
export const DISCOUNT_TIERS = [
  { differentEpisodes: 2, percent: 10 },
  { differentEpisodes: 3, percent: 20 },
];
