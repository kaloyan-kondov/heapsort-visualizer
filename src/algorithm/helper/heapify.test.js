import { describe, it, expect } from "vitest";
import { heapify, getLeftChild, getRightChild } from "./heapify";

describe("heapify", () => {
  describe("maxHeapify", () => {
    it("should work", () => {
      const array = [1, 3, 2];

      [...heapify(array, 3, 0, true)];

      expect(array[0]).toBeGreaterThanOrEqual(array[1]);
      expect(array[0]).toBeGreaterThanOrEqual(array[2]);
    });

    it("should work on subtree", () => {
      const array = [10, 20, 30, 5, 1];

      [...heapify(array, 5, 0, true)];

      expect(array[0]).toBe(30);
    });

    it("should handle max-heap", () => {
      const array = [50, 30, 20, 10, 5];
      const expected = [50, 30, 20, 10, 5];

      [...heapify(array, 5, 0, true)];

      expect(array).toEqual(expected);
    });

    it("should handle single element", () => {
      const array = [42];
      const expected = [42];

      [...heapify(array, 1, 0)];

      expect(array).toEqual(expected);
    });

    it("should handle empty array", () => {
      const array = [];
      const expected = [];

      [...heapify(array, 0, 0)];

      expect(array).toStrictEqual(expected);
    });
  });

  describe("minHeapify", () => {
    it("should work", () => {
      const array = [3, 2, 1];

      [...heapify(array, 3, 0, false)];

      expect(array[0]).toBeLessThanOrEqual(array[1]);
      expect(array[0]).toBeLessThanOrEqual(array[2]);
    });

    it("should work on subtree", () => {
      const array = [40, 20, 10, 5, 1];

      [...heapify(array, 5, 1, false)];

      expect(array[1]).toBe(1);
    });

    it("should handle min-heap", () => {
      const array = [5, 10, 15, 20, 25];
      const original = [...array];

      [...heapify(array, 5, 0, false)];

      expect(array).toEqual(original);
    });

    it("should handle single element", () => {
      const array = [42];

      [...heapify(array, 1, 0, false)];

      expect(array).toEqual([42]);
    });

    it("should handle empty array", () => {
      const array = [];

      [...heapify(array, 0, 0, false)];

      expect(array).toStrictEqual([]);
    });
  });
});

describe("getLeftChild", () => {
  it("should work for even numbers", () => {
    const parent = 2;

    const left = getLeftChild(parent);

    expect(left).toBe(5);
  });

  it("should work for odd numbers", () => {
    const parent = 3;

    const left = getLeftChild(parent);

    expect(left).toBe(7);
  });

  it("should work for root element", () => {
    const root = 0;

    const left = getLeftChild(root);

    expect(left).toBe(1);
  });
});

describe("getRightChild", () => {
  it("should work for even numbers", () => {
    const parent = 2;

    const right = getRightChild(parent);

    expect(right).toBe(6);
  });

  it("should work for odd numbers", () => {
    const parent = 3;

    const right = getRightChild(parent);

    expect(right).toBe(8);
  });

  it("should work for root element", () => {
    const parent = 0;

    const right = getRightChild(parent);

    expect(right).toBe(2);
  });
});
