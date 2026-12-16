import { SAGA_EPISODES, SAGA_TITLE } from "./catalog";

export type Movie =
  { kind: "saga"; episode: number } | { kind: "other"; title: string };

export function parseCart(text: string): Movie[] {
  return text
    .split("\n")
    .map((line) => line.trim().replace(/\s+/g, " "))
    .filter((line) => line !== "")
    .map(toMovie);
}

function toMovie(title: string): Movie {
  const episode = SAGA_EPISODES.find(
    (number) => title.toLowerCase() === `${SAGA_TITLE} ${number}`.toLowerCase(),
  );
  return episode === undefined
    ? { kind: "other", title }
    : { kind: "saga", episode };
}
