import { describe, it, expect } from "vitest";
import { heapSort } from "./heapSort";

describe("heapSort", () => {
  describe("ascending", () => {
    it("should work", () => {
      const array = [2, 0, 1, 6, 3, 5, 9, 7];
      const expected = [0, 1, 2, 3, 5, 6, 7, 9];

      [...heapSort(array, true)];

      expect(array).toStrictEqual(expected);
    });

    it("should work for sorted array", () => {
      const array = [0, 1, 4, 6, 8, 9];
      const expected = [0, 1, 4, 6, 8, 9];

      [...heapSort(array, true)];

      expect(array).toStrictEqual(expected);
    });

    it("should work for array with single element", () => {
      const array = [42];
      const expected = [42];

      [...heapSort(array, true)];

      expect(array).toStrictEqual(expected);
    });

    it("should work for empty array", () => {
      const array = [];
      const expected = [];

      [...heapSort(array, true)];

      expect(array).toStrictEqual(expected);
    });

    it("should work for array with identical elements", () => {
      const array = [1, 1, 1, 1, 1, 1, 1];
      const expected = [1, 1, 1, 1, 1, 1, 1];

      [...heapSort(array, true)];

      expect(array).toStrictEqual(expected);
    });

    it("should work for arrays with repeated elements", () => {
      const array = [1, 4, 4, 0, 3, 9, 2, 8, 2, 2];
      const expected = [0, 1, 2, 2, 2, 3, 4, 4, 8, 9];

      [...heapSort(array, true)];

      expect(array).toStrictEqual(expected);
    });
  });

  describe("descending", () => {
    it("should work", () => {
      const array = [2, 0, 1, 6, 3, 5, 9, 7];
      const expected = [9, 7, 6, 5, 3, 2, 1, 0];

      [...heapSort(array, false)];

      expect(array).toStrictEqual(expected);
    });

    it("should work for sorted array", () => {
      const array = [9, 8, 6, 4, 1, 0];
      const expected = [9, 8, 6, 4, 1, 0];

      [...heapSort(array, false)];

      expect(array).toStrictEqual(expected);
    });

    it("should work for array with single element", () => {
      const array = [42];
      const expected = [42];

      [...heapSort(array, false)];

      expect(array).toStrictEqual(expected);
    });

    it("should work for empty array", () => {
      const array = [];
      const expected = [];

      [...heapSort(array, false)];

      expect(array).toStrictEqual(expected);
    });

    it("should work for array with identical elements", () => {
      const array = [1, 1, 1, 1, 1, 1, 1];
      const expected = [1, 1, 1, 1, 1, 1, 1];

      [...heapSort(array, false)];

      expect(array).toStrictEqual(expected);
    });

    it("should work for arrays with repeated elements", () => {
      const array = [1, 4, 4, 0, 3, 9, 2, 8, 2, 2];
      const expected = [9, 8, 4, 4, 3, 2, 2, 2, 1, 0];

      [...heapSort(array, false)];

      expect(array).toStrictEqual(expected);
    });
  });
});
