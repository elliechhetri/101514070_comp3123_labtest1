// q1.js

function lowerCaseWords(mixedArray) {
  return new Promise((resolve, reject) => {
    try {
      if (!Array.isArray(mixedArray)) {
        throw new TypeError('Input must be an array');
      }

      const result = mixedArray
        .filter((item) => typeof item === 'string')
        .map((word) => word.toLowerCase());

      resolve(result);
    } catch (err) {
      reject(err);
    }
  });
}

// demo
lowerCaseWords(['PIZZA', 10, true, 'Hello', 'WORLD'])
  .then((res) => console.log('Result 1:', res))
  .catch((e) => console.error('Error 1:', e.message));

lowerCaseWords('not an array')
  .then((res) => console.log('Result 2:', res))
  .catch((e) => console.error('Error 2:', e.message));
