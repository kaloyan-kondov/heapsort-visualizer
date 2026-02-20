import { heapify } from "./heapify";

/**
 * Transforms an array into a heap data structure (max-heap or min-heap).
 *
 * @param {*} array the input array
 * @param {*} ascending True if heapsort should use a max-heap (default). False if it should use a min-heap.
 */
export function* buildHeap(array, ascending) {
  const n = array.length;
  const startIndex = Math.floor(n / 2) - 1;

  yield {
    type: "PHASE_START",
    phase: "BUILD_HEAP",
    indices: [],
    array: [...array],
    message: `Aufbau des ${ascending ? "Max" : "Min"}-Heaps wird an Index ${startIndex} gestartet.`,
  };

  for (let i = startIndex; i >= 0; i--) {
    yield* heapify(array, n, i, ascending);

    yield {
      type: "HEAPIFY_COMPLETE",
      indices: [i],
      array: [...array],
      message: `Heap-Eigenschaft für den Teilbaum mit Wurzel an Index ${i} hergestellt.`,
    };
  }

  yield {
    type: "DONE",
    indices: [],
    array: [...array],
    message: `${ascending === true ? "Max-" : "Min-"}Heap wurde erstellt. Sortierphase beginnt.`,
  };
}
