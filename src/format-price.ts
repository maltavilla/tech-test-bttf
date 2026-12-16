import type { Cents } from "./pricing/catalog";

const euros = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
});

export function formatPrice(amount: Cents): string {
  return euros.format(amount / 100);
}
