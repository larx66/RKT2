export function spawnFish(count) {
  return Array.from({ length: count }, () => {
    return new Promise((resolve, reject) => {
      const delay = getRandomDelay();

      setTimeout(() => {
        if (shouldCatch()) {
          resolve('Поймал рыбу!');
        } else {
          reject('Упс, рыба уплыла...');
        }
      }, delay);
    });
  });
}

function getRandomDelay() {
  return (Math.floor(Math.random() * 5) + 1) * 1000;
}

function shouldCatch() {
  return Math.random() < 0.7;
}