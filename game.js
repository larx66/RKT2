import { spawnFish } from './fish.js';
import { printResults, printCatch, printEscape } from './ui.js';


export async function catchFish(count) {
  const fishes = spawnFish(count);
  const results = await Promise.allSettled(fishes);

  let caught = 0;
  let escaped = 0;

  for (const r of results) {
    if (r.status === 'fulfilled') caught++;
    else escaped++;
  }

  return { caught, escaped };
}


export async function startFishing(count) {
  const result = await catchFish(count);
  printResults(result);
}


export async function watchFishing(count) {
  const fishes = spawnFish(count);

  let caught = 0;
  let escaped = 0;

  for (const fish of fishes) {
    try {
      await fish;
      caught++;
      printCatch();
    } catch {
      escaped++;
      printEscape();
    }
  }

  printResults({ caught, escaped });
}


export const DIFFICULTY = {
  EASY: { name: 'лёгкий', fish: 3 },
  MEDIUM: { name: 'средний', fish: 5 },
  HARD: { name: 'сложный', fish: 10 },
};

export function chooseDifficulty() {
  const arg = process.argv[2];

  switch (arg) {
    case 'easy':
      return DIFFICULTY.EASY;
    case 'medium':
      return DIFFICULTY.MEDIUM;
    case 'hard':
      return DIFFICULTY.HARD;
    default:
      console.log('Используй: easy | medium | hard');
      return DIFFICULTY.EASY;
  }
}