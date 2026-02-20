/**
 * Restores the heap property for a given array.
 *
 * @param {*} array the given array
 * @param {*} heapSize the size of the heap
 * @param {*} i the root node of the heapify operation
 * @param {*} ascending true: heapsort should use max-heaps, false: heapsort should use min-heaps
 */
export function* heapify(array, heapSize, i, ascending) {
  let target = i;
  const left = getLeftChild(i);
  const right = getRightChild(i);

  yield {
    type: "COMPARE",
    indices: [i, left, right].filter((idx) => idx < heapSize),
    array: [...array],
    message: `Das Element ${array[i]} an Index ${i} wird mit seinen Kindern verglichen.`,
  };

  // is true if we are building a max-heap, false if we are building a min-heap
  const isBetter = ascending ? (a, b) => a > b : (a, b) => a < b;

  // used in the messages to describe the relationship between parent and child nodes
  const betterWord = ascending ? "größer" : "kleiner";

  if (left < heapSize && isBetter(array[left], array[i])) {
    target = left;
    yield {
      type: "NEW_TARGET",
      indices: [left],
      array: [...array],
      message: `Das Kind ${array[left]} an Index ${left} ist ${betterWord} als sein Elternknoten an Index ${i}.`,
    };
  } else if (left >= heapSize) {
    yield {
      type: "HIGHLIGHT",
      indices: [i],
      array: [...array],
      message: `Das Element ${array[i]} an Index ${i} hat kein linkes Kind.`,
    };
    target = i;
  } else {
    target = i;
  }

  if (right < heapSize && isBetter(array[right], array[target])) {
    const previousTarget = target;
    target = right;
    yield {
      type: "NEW_TARGET",
      indices: [right],
      array: [...array],
      message: `Das rechte Kind ${array[right]} an Index ${right} ist ${betterWord} als der aktuelle Kandidat ${array[previousTarget]} an Index ${previousTarget}.`,
    };
  } else if (right >= heapSize) {
    yield {
      type: "HIGHLIGHT",
      indices: [target],
      array: [...array],
      message: `Das Element ${array[target]} an Index ${target} hat kein rechtes Kind.`,
    };
  }

  // swap if needed
  if (target !== i) {
    yield {
      type: "SWAP",
      indices: [i, target],
      array: [...array],
      message: `Das Element ${array[i]} an Index ${i} wird mit Element ${array[target]} an Index ${target} vertauscht.`,
    };

    [array[i], array[target]] = [array[target], array[i]];

    yield* heapify(array, heapSize, target, ascending);
  } else {
    yield {
      type: "HEAP_PROPERTY_SATISFIED",
      indices: [i],
      array: [...array],
      message: `Elternknoten ${array[i]} an Index ${i} erfüllt die ${ascending ? "Max" : "Min"}-Heap-Eigenschaft.`,
    };
  }
}

/**
 * Returns the left child of a parent node with index {@link i} in a complete binary tree.
 * @param {*} i the index of the parent node
 * @returns the index of the left child
 */
export function getLeftChild(i) {
  return 2 * i + 1;
}

/**
 * Returns the right child of a parent node with index {@link i} in a complete binary tree.
 * @param {*} i the index of the parent node
 * @returns the index of the right child
 */
export function getRightChild(i) {
  return 2 * i + 2;
}
