// This function is responsible for shuffling the flashcards.
// Uses Fisher-Yates shuffle algorithm
const shuffle = (cards) => {
  // Handle invalid inputs - null/undefined
  if (!cards) {
    throw new Error('Cards array is required');
  }

  // Handle invalid inputs - not an array
  if (!Array.isArray(cards)) {
    throw new TypeError('Cards must be an array');
  }

  // Create a copy to avoid mutating original array
  const newCardsArray = [...cards];
  let current = newCardsArray.length;

  while (current !== 0) {
    const randomIndex = Math.floor(Math.random() * current);
    current -= 1;

    // Fisher-Yates shuffle swap
    [newCardsArray[current], newCardsArray[randomIndex]] = [
      newCardsArray[randomIndex],
      newCardsArray[current],
    ];
  }

  return newCardsArray;
};

export { shuffle };
