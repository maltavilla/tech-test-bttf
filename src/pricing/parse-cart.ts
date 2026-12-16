import {
  SAGA_EPISODES,
  SAGA_FRENCH_TITLE,
  SAGA_SHORT_TITLE,
  SAGA_TITLE,
  type Movie,
} from "./catalog";

// As on the boxes, "Part II", for up to nine episodes.
const ROMAN_NUMERALS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

// Every accepted way to write an episode: see
// docs/decisions/0007-recognize-box-titles-and-short-form.md.
const EPISODE_BY_TITLE = acceptedTitles();

// What makes a line look like the saga: see docs/decisions/0008-flag-lines-to-check.md.
const SAGA_NAMES = [SAGA_TITLE, SAGA_SHORT_TITLE, SAGA_FRENCH_TITLE].map(
  normalize,
);
const MAX_TYPOS = 2;

export function parseCart(text: string): Movie[] {
  return text
    .split("\n")
    .map((line) => line.trim().replace(/\s+/g, " "))
    .filter((line) => line !== "")
    .map(toMovie);
}

function toMovie(title: string): Movie {
  const normalized = normalize(title);
  const episode = EPISODE_BY_TITLE.get(normalized);
  if (episode !== undefined) return { kind: "saga", episode };
  return looksLikeSaga(normalized)
    ? { kind: "lookalike", title }
    : { kind: "other", title };
}

function looksLikeSaga(normalized: string): boolean {
  return (
    SAGA_NAMES.some((name) => normalized.includes(name)) ||
    [...EPISODE_BY_TITLE.keys()].some(
      (accepted) => editDistance(normalized, accepted) <= MAX_TYPOS,
    )
  );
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

// Levenshtein distance: the number of letters to add, remove or replace
// to turn one text into the other, computed row by row.
function editDistance(from: string, to: string): number {
  let previousRow = Array.from({ length: to.length + 1 }, (_, index) => index);
  for (let i = 1; i <= from.length; i++) {
    const row = [i];
    for (let j = 1; j <= to.length; j++) {
      const replaceCost = from[i - 1] === to[j - 1] ? 0 : 1;
      row[j] = Math.min(
        previousRow[j] + 1,
        row[j - 1] + 1,
        previousRow[j - 1] + replaceCost,
      );
    }
    previousRow = row;
  }
  return previousRow[to.length];
}

// Case, spaces and punctuation do not count: "B.T.T.F. 3" is "bttf3".
function normalize(title: string): string {
  return title.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}
