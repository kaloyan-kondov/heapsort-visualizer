import { describe, it, expect } from "vitest";
import { buildHeap } from "./buildHeap";

describe("buildHeap", () => {
  describe("maxHeap", () => {
    it("should work", () => {
      const array = [1, 10, 5, 15, 0, 20];
      const expected = [20, 15, 5, 10, 0, 1];

      [...buildHeap(array, true)];

      expect(array).toStrictEqual(expected);
    });

    it("should work for a single element", () => {
      const array = [42];
      const expected = [42];

      [...buildHeap(array, true)];

      expect(array).toStrictEqual(expected);
    });

    it("should work for an empty array", () => {
      const array = [];
      const expected = [];

      [...buildHeap(array, true)];

      expect(array).toStrictEqual(expected);
    });

    it("should not mutate heap", () => {
      const array = [10, 8, 10, 5, 2, 6];
      const expected = [10, 8, 10, 5, 2, 6];

      [...buildHeap(array, true)];

      expect(array).toStrictEqual(expected);
    });
  });

  describe("minHeap", () => {
    it("should work", () => {
      const array = [1, 10, 5, 15, 0, 20];
      const expected = [0, 1, 5, 15, 10, 20];

      [...buildHeap(array, false)];

      expect(array).toStrictEqual(expected);
    });

    it("should work for a single element", () => {
      const array = [42];
      const expected = [42];

      [...buildHeap(array, false)];

      expect(array).toStrictEqual(expected);
    });

    it("should work for an empty array", () => {
      const array = [];
      const expected = [];

      [...buildHeap(array, false)];

      expect(array).toStrictEqual(expected);
    });

    it("should not mutate heap", () => {
      const array = [0, 1, 5, 15, 10, 20];
      const expected = [0, 1, 5, 15, 10, 20];

      [...buildHeap(array, false)];

      expect(array).toStrictEqual(expected);
    });
  });
});
