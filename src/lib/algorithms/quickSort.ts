import type { SortingStep, AlgorithmInfo } from './types';

const code = `function quickSort(arr, low, high) {
  if (low < high) {
    let pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
}

function partition(arr, low, high) {
  let pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}`;

export const info: AlgorithmInfo = {
  name: 'Quick Sort',
  description:
    'Quicksort is an efficient, in-place, comparison-based, divide and conquer sorting algorithm. Quicksort is a cache-efficient algorithm, because it linearly scans the input and linearly partitions it. ',
  complexity: {
    best: 'O(n log n)',
    average: 'O(n log n)',
    worst: 'O(n²)',
    space: 'O(log n)',
  },
  code,
};

export function quickSort(array: number[]): SortingStep[] {
  const steps: SortingStep[] = [];
  const arr = [...array];

  function partition(low: number, high: number): number {
    const pivot = arr[high];
    steps.push({
      array: [...arr],
      highlights: { [high]: 'pivot' },
      codeLine: 9,
    });
    let i = low - 1;
    steps.push({ array: [...arr], highlights: { [high]: 'pivot' }, codeLine: 10 });

    for (let j = low; j < high; j++) {
      steps.push({
        array: [...arr],
        highlights: { [high]: 'pivot', [j]: 'comparing' },
        codeLine: 11,
      });

      if (arr[j] < pivot) {
        steps.push({
          array: [...arr],
          highlights: { [high]: 'pivot', [j]: 'comparing' },
          codeLine: 12,
        });
        i++;
        steps.push({
          array: [...arr],
          highlights: { [high]: 'pivot', [j]: 'comparing', [i]: 'comparing' },
          codeLine: 13,
        });

        [arr[i], arr[j]] = [arr[j], arr[i]];
        steps.push({
          array: [...arr],
          highlights: { [high]: 'pivot', [j]: 'swapping', [i]: 'swapping' },
          codeLine: 14,
        });
      }
    }

    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    steps.push({
      array: [...arr],
      highlights: { [high]: 'swapping', [i + 1]: 'swapping' },
      codeLine: 17,
    });
    
    return i + 1;
  }

  function sort(low: number, high: number) {
    if (low < high) {
      steps.push({ array: [...arr], highlights: {}, codeLine: 2 });
      const pi = partition(low, high);
       const sortedHighlights: { [key: number]: 'sorted' } = {};
       sortedHighlights[pi] = 'sorted';
      steps.push({ array: [...arr], highlights: sortedHighlights, codeLine: 3 });

      sort(low, pi - 1);
      steps.push({ array: [...arr], highlights: sortedHighlights, codeLine: 4 });
      
      sort(pi + 1, high);
      steps.push({ array: [...arr], highlights: sortedHighlights, codeLine: 5 });
    }
  }

  sort(0, arr.length - 1);

  const finalHighlights: { [index: number]: 'sorted' } = {};
  for(let i=0; i<arr.length; i++) finalHighlights[i] = 'sorted';
  steps.push({
    array: [...arr],
    highlights: finalHighlights,
    codeLine: 19,
  });

  return steps;
}
