const FISH_TYPES = ['карп', 'щука', 'окунь', 'лещ'];

function randomFish() {
  return FISH_TYPES[Math.floor(Math.random() * FISH_TYPES.length)];
}

export function printResults({ caught, escaped }) {
  console.log(`🐻 Итого: поймано ${caught}, уплыло ${escaped}`);
}

export function printCatch() {
  console.log(`🎣 Поймал ${randomFish()}!`);
}

export function printEscape() {
  console.log(`💨 ${randomFish()} ушёл...`);
}

