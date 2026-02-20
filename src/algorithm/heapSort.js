import { buildHeap, heapify } from "./helper";

/**
 * Sorts a given array in ascending order using the heapsort algorithm.
 * @param {*} array the given array
 * @param {*} ascending true: heapsort should use max-heaps, false: heapsort should use min-heaps
 */
export function* heapSort(array, ascending) {
  const n = array.length;

  yield {
    type: "START",
    indices: [],
    array: [...array],
    message: `Heapsort wird mit ${ascending ? "Max-Heap (aufsteigende Sortierung)" : "Min-Heap (absteigende Sortierung)"} gestartet.`,
  };

  // nothing to sort here
  if (n <= 1) {
    yield {
      type: "ALGORITHM_COMPLETE",
      indices: [],
      array: [...array],
      message: `${n === 0 ? "Array ist leer " : "Array hat ein Element "} und ist damit bereits sortiert.`,
    };

    return;
  }

  // building phase
  yield* buildHeap(array, ascending);

  // sorting phase
  for (let i = n - 1; i > 0; i--) {
    yield {
      type: "SWAP",
      indices: [0, i],
      array: [...array],
      message: `Wurzelelement ${array[0]} wird mit Element ${array[i]} an Index ${i} vertauscht.`,
    };

    [array[0], array[i]] = [array[i], array[0]];

    yield {
      type: "SWAP_COMPLETE",
      indices: [0, i],
      array: [...array],
      message: `Element ${array[i]} ist jetzt an seiner endgültigen Position ${i}.`,
    };

    yield {
      type: "HEAPIFY_START",
      indices: [0],
      array: [...array],
      message: `Heapify an Index 0 wird gestartet.`,
    };

    yield* heapify(array, i, 0, ascending);

    yield {
      type: "HEAPIFY_COMPLETE",
      indices: [0],
      array: [...array],
      message: `Heap-Eigenschaft an Index 0 wiederhergestellt.`,
    };
  }

  yield {
    type: "ALGORITHM_COMPLETE",
    indices: [],
    array: [...array],
    message: `Ende von Heapsort. Das Array ist nun ${ascending ? "aufsteigend " : "absteigend "}sortiert.`,
  };
}
