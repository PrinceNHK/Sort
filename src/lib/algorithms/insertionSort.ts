import type { SortingStep, AlgorithmInfo } from './types';

const code = `function insertionSort(arr) {
  const n = arr.length;
  for (let i = 1; i < n; i++) {
    let current = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > current) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = current;
  }
  return arr;
}`;

export const info: AlgorithmInfo = {
  name: 'Insertion Sort',
  description:
    'Insertion sort is a simple sorting algorithm that builds the final sorted array one item at a time. It iterates through an input array and removes one element per iteration, finds the place the element belongs in the array, and then places it there.',
  complexity: {
    best: 'O(n)',
    average: 'O(n²)',
    worst: 'O(n²)',
    space: 'O(1)',
  },
  code,
};

export function insertionSort(array: number[]): SortingStep[] {
  const steps: SortingStep[] = [];
  const arr = [...array];
  const n = arr.length;

  steps.push({ array: [...arr], highlights: { 0: 'sorted' }, codeLine: 1 });

  for (let i = 1; i < n; i++) {
    steps.push({
      array: [...arr],
      highlights: { ...getSortedHighlights(i), [i]: 'comparing' },
      codeLine: 3,
    });
    let current = arr[i];
    steps.push({
      array: [...arr],
      highlights: { ...getSortedHighlights(i), [i]: 'comparing' },
      codeLine: 4,
    });
    let j = i - 1;
    steps.push({
      array: [...arr],
      highlights: { ...getSortedHighlights(i), [i]: 'comparing', [j]: 'comparing' },
      codeLine: 5,
    });

    while (j >= 0 && arr[j] > current) {
      steps.push({
        array: [...arr],
        highlights: { ...getSortedHighlights(i), [i]: 'comparing', [j]: 'comparing' },
        codeLine: 6,
      });
      arr[j + 1] = arr[j];
      steps.push({
        array: [...arr],
        highlights: { ...getSortedHighlights(i), [j + 1]: 'swapping', [j]: 'swapping' },
        codeLine: 7,
      });
      j--;
      steps.push({
        array: [...arr],
        highlights: { ...getSortedHighlights(i), [j + 1]: 'swapping' },
        codeLine: 8,
      });
    }
    arr[j + 1] = current;
    steps.push({
      array: [...arr],
      highlights: { ...getSortedHighlights(i), [j + 1]: 'swapping' },
      codeLine: 10,
    });
  }

  const finalHighlights: { [index: number]: 'sorted' } = {};
  for(let i=0; i<n; i++) finalHighlights[i] = 'sorted';
  steps.push({
    array: [...arr],
    highlights: finalHighlights,
    codeLine: 12,
  });

  return steps;
}

function getSortedHighlights(end: number): { [key: number]: 'sorted' } {
  const highlights: { [key: number]: 'sorted' } = {};
  for (let k = 0; k < end; k++) {
    highlights[k] = 'sorted';
  }
  return highlights;
}
