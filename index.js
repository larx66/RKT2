import { chooseDifficulty, watchFishing } from './src/game.js';

const level = chooseDifficulty();
watchFishing(level.fish);