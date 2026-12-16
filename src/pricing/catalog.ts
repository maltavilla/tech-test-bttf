// Integer cents, never floats: see docs/decisions/0002-store-prices-in-cents.md.
export type Cents = number;

export const SAGA_TITLE = "Back to the Future";
// Usual short form of the saga's title, as in "BTTF 1".
export const SAGA_SHORT_TITLE = "BTTF";
export const SAGA_EPISODES = [1, 2, 3];

export const SAGA_DVD_PRICE: Cents = 1500;
export const OTHER_MOVIE_PRICE: Cents = 2000;

// Discount on every saga DVD in the cart, by number of different episodes.
export const DISCOUNT_TIERS = [
  { differentEpisodes: 2, percent: 10 },
  { differentEpisodes: 3, percent: 20 },
];
