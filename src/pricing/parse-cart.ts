import { SAGA_EPISODES, SAGA_SHORT_TITLE, SAGA_TITLE } from "./catalog";

export type Movie =
  { kind: "saga"; episode: number } | { kind: "other"; title: string };

// As on the boxes, "Part II", for up to nine episodes.
const ROMAN_NUMERALS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

// Every accepted way to write an episode: see
// docs/decisions/0007-recognize-box-titles-and-short-form.md.
const EPISODE_BY_TITLE = acceptedTitles();

export function parseCart(text: string): Movie[] {
  return text
    .split("\n")
    .map((line) => line.trim().replace(/\s+/g, " "))
    .filter((line) => line !== "")
    .map(toMovie);
}

function toMovie(title: string): Movie {
  const episode = EPISODE_BY_TITLE.get(normalize(title));
  return episode === undefined
    ? { kind: "other", title }
    : { kind: "saga", episode };
}

function acceptedTitles(): Map<string, number> {
  // The box of the first film has no number.
  const titles = new Map([[normalize(SAGA_TITLE), 1]]);
  for (const episode of SAGA_EPISODES) {
    const numbers = [String(episode), ROMAN_NUMERALS[episode - 1]].filter(
      (number) => number !== undefined,
    );
    for (const name of [SAGA_TITLE, SAGA_SHORT_TITLE]) {
      for (const number of numbers) {
        titles.set(normalize(`${name} ${number}`), episode);
        titles.set(normalize(`${name} Part ${number}`), episode);
      }
    }
  }
  return titles;
}

// Case, spaces and punctuation do not count: "B.T.T.F. 3" is "bttf3".
function normalize(title: string): string {
  return title.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}
