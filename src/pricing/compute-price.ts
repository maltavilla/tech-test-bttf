import {
  DISCOUNT_TIERS,
  OTHER_MOVIE_PRICE,
  SAGA_DVD_PRICE,
  type Cents,
} from "./catalog";
import type { Movie } from "./parse-cart";

export type PriceBreakdown = {
  sagaSubtotal: Cents;
  discountPercent: number;
  discount: Cents;
  otherMoviesSubtotal: Cents;
  total: Cents;
};

export function computePrice(movies: Movie[]): PriceBreakdown {
  const sagaEpisodes = movies.flatMap((movie) =>
    movie.kind === "saga" ? [movie.episode] : [],
  );
  const otherMoviesCount = movies.length - sagaEpisodes.length;

  const sagaSubtotal = sagaEpisodes.length * SAGA_DVD_PRICE;
  const discountPercent = findDiscountPercent(new Set(sagaEpisodes).size);
  const discount = computeDiscount(sagaSubtotal, discountPercent);
  const otherMoviesSubtotal = otherMoviesCount * OTHER_MOVIE_PRICE;

  return {
    sagaSubtotal,
    discountPercent,
    discount,
    otherMoviesSubtotal,
    total: sagaSubtotal - discount + otherMoviesSubtotal,
  };
}

// Rounded once, on the saga subtotal: see docs/decisions/0004-round-discount-to-nearest-cent.md.
export function computeDiscount(subtotal: Cents, percent: number): Cents {
  return Math.round((subtotal * percent) / 100);
}

function findDiscountPercent(differentEpisodes: number): number {
  const reachedTiers = DISCOUNT_TIERS.filter(
    (tier) => differentEpisodes >= tier.differentEpisodes,
  );
  return Math.max(0, ...reachedTiers.map((tier) => tier.percent));
}
