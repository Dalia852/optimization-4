/* eslint-disable no-undef */
import { expect } from "chai";
import { shuffle } from "../starter/src/shuffle.js";

describe("Shuffle Function", () => {
  // === HAPPY PATH ===
  it("should shuffle the indexes of an array", () => {
    const originalArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const shuffledArray = shuffle(originalArray);

    // Test 1: Shuffled array should have the same length
    expect(shuffledArray).to.have.lengthOf(originalArray.length);

    // Test 2: Shuffled array should contain all original elements
    originalArray.forEach((item) => {
      expect(shuffledArray).to.include(item);
    });

    // Test 3: Original array should not be modified
    expect(originalArray).to.deep.equal([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  it("should return a different order (statistical test)", () => {
    const originalArray = [1, 2, 3, 4, 5];
    const shuffledArray = shuffle(originalArray);

    // With 5 elements, there's a very small chance they're in the same order
    const isDifferent = shuffledArray.some(
      (val, idx) => val !== originalArray[idx],
    );
    expect(isDifferent).to.be.true;
  });

  it("should return a new array (not mutate original)", () => {
    const originalArray = [1, 2, 3, 4, 5];
    const originalRef = originalArray;

    const shuffledArray = shuffle(originalArray);

    // Should not be the same reference
    expect(shuffledArray).to.not.equal(originalRef);

    // Original should remain unchanged
    expect(originalArray).to.deep.equal([1, 2, 3, 4, 5]);
  });

  it("should shuffle objects with properties preserved", () => {
    const cards = [
      { id: 1, term: "Q1", description: "A1" },
      { id: 2, term: "Q2", description: "A2" },
      { id: 3, term: "Q3", description: "A3" },
    ];

    const shuffled = shuffle(cards);

    // All items should still be present
    expect(shuffled).to.have.lengthOf(3);
    shuffled.forEach((card) => {
      expect(card).to.have.property("id");
      expect(card).to.have.property("term");
      expect(card).to.have.property("description");
    });
  });

  // === INVALID ARGUMENTS - THROWN ERRORS ===
  it("should throw error when cards is null", () => {
    expect(() => shuffle(null)).to.throw("Cards array is required");
  });

  it("should throw error when cards is undefined", () => {
    expect(() => shuffle(undefined)).to.throw("Cards array is required");
  });

  it("should throw TypeError when cards is not an array (string)", () => {
    expect(() => shuffle("not an array")).to.throw("Cards must be an array");
  });

  it("should throw TypeError when cards is an object", () => {
    expect(() => shuffle({ id: 1 })).to.throw("Cards must be an array");
  });

  it("should throw TypeError when cards is a number", () => {
    expect(() => shuffle(123)).to.throw("Cards must be an array");
  });

  it("should throw TypeError when cards is a boolean", () => {
    expect(() => shuffle(true)).to.throw("Cards must be an array");
  });

  // === BOUNDARY VALUES ===
  it("should handle empty array", () => {
    const emptyArray = [];
    const shuffled = shuffle(emptyArray);

    expect(shuffled).to.be.an("array");
    expect(shuffled).to.have.lengthOf(0);
    expect(shuffled).to.deep.equal([]);
  });

  it("should handle single item array", () => {
    const singleItem = [42];
    const shuffled = shuffle(singleItem);

    expect(shuffled).to.have.lengthOf(1);
    expect(shuffled[0]).to.equal(42);
  });

  it("should handle two item array", () => {
    const twoItems = [1, 2];
    const shuffled = shuffle(twoItems);

    expect(shuffled).to.have.lengthOf(2);
    expect(shuffled).to.include(1);
    expect(shuffled).to.include(2);
  });

  it("should handle large array (1000 items)", () => {
    const largeArray = Array.from({ length: 1000 }, (_, i) => i);
    const shuffled = shuffle(largeArray);

    expect(shuffled).to.have.lengthOf(1000);
    largeArray.forEach((item) => {
      expect(shuffled).to.include(item);
    });
  });

  // === EDGE CASES ===
  it("should handle array with null/undefined items", () => {
    const arrayWithNulls = [null, 1, undefined, 2, null];
    const shuffled = shuffle(arrayWithNulls);

    expect(shuffled).to.have.lengthOf(5);
    expect(shuffled).to.include(null);
    expect(shuffled).to.include(undefined);
    expect(shuffled).to.include(1);
    expect(shuffled).to.include(2);
  });

  it("should handle array with duplicate values", () => {
    const duplicates = [1, 1, 2, 2, 3, 3];
    const shuffled = shuffle(duplicates);

    expect(shuffled).to.have.lengthOf(6);
    expect(shuffled.filter((x) => x === 1)).to.have.lengthOf(2);
    expect(shuffled.filter((x) => x === 2)).to.have.lengthOf(2);
    expect(shuffled.filter((x) => x === 3)).to.have.lengthOf(2);
  });

  it("should handle array with mixed types", () => {
    const mixedArray = [1, "string", true, { id: 1 }, null];
    const shuffled = shuffle(mixedArray);

    expect(shuffled).to.have.lengthOf(5);
    expect(shuffled).to.include(1);
    expect(shuffled).to.include("string");
    expect(shuffled).to.include(true);
  });

  // === RANDOMNESS VERIFICATION ===
  it("should produce different shuffles on multiple calls", () => {
    const originalArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    const shuffle1 = JSON.stringify(shuffle(originalArray));
    const shuffle2 = JSON.stringify(shuffle(originalArray));
    const shuffle3 = JSON.stringify(shuffle(originalArray));

    // At least one should be different (statistically very likely)
    const allIdentical = shuffle1 === shuffle2 && shuffle2 === shuffle3;
    expect(allIdentical).to.be.false;
  });

  it("should have reasonably random distribution", () => {
    // Test that each position appears at first index multiple times
    const cards = [1, 2, 3];
    const positionCounts = { 1: 0, 2: 0, 3: 0 };
    const iterations = 300;

    for (let i = 0; i < iterations; i++) {
      const shuffled = shuffle([...cards]);
      positionCounts[shuffled[0]] += 1;
    }

    // Each value should appear at first position roughly equally
    Object.values(positionCounts).forEach((count) => {
      // With 300 iterations and 3 positions, expect ~100 each
      // Allow 50-150 range to account for randomness
      expect(count).to.be.greaterThan(50);
      expect(count).to.be.lessThan(150);
    });
  });
});
