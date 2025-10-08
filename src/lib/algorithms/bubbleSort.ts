import type { SortingStep, AlgorithmInfo } from './types';

const code = `function bubbleSort(arr) {
  const n = arr.length;
  let swapped;
  do {
    swapped = false;
    for (let i = 0; i < n - 1; i++) {
      if (arr[i] > arr[i + 1]) {
        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
        swapped = true;
      }
    }
  } while (swapped);
  return arr;
}`;

export const info: AlgorithmInfo = {
  name: 'Bubble Sort',
  description:
    'Bubble Sort is a simple sorting algorithm that repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order. The pass through the list is repeated until the list is sorted.',
  complexity: {
    best: 'O(n)',
    average: 'O(n²)',
    worst: 'O(n²)',
    space: 'O(1)',
  },
  code,
};

export function bubbleSort(array: number[]): SortingStep[] {
  const steps: SortingStep[] = [];
  const arr = [...array];
  const n = arr.length;

  steps.push({ array: [...arr], highlights: {}, codeLine: 1 });

  let swapped;
  let sortedCount = 0;
  do {
    steps.push({ array: [...arr], highlights: {}, codeLine: 4 });
    swapped = false;
    steps.push({ array: [...arr], highlights: {}, codeLine: 5 });

    for (let i = 0; i < n - 1 - sortedCount; i++) {
      steps.push({
        array: [...arr],
        highlights: { [i]: 'comparing', [i + 1]: 'comparing' },
        codeLine: 6,
      });

      if (arr[i] > arr[i + 1]) {
        steps.push({
          array: [...arr],
          highlights: { [i]: 'comparing', [i + 1]: 'comparing' },
          codeLine: 7,
        });

        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
        swapped = true;
        steps.push({
          array: [...arr],
          highlights: { [i]: 'swapping', [i + 1]: 'swapping' },
          codeLine: 8,
        });
      }
    }
    
    // Mark the last element as sorted
    const sortedIndex = n - 1 - sortedCount;
    const currentHighlights = { ...steps[steps.length-1].highlights };
    for (let k = sortedIndex; k < n; k++) {
        currentHighlights[k] = 'sorted';
    }
     steps.push({
        array: [...arr],
        highlights: currentHighlights,
        codeLine: 11
      });

    sortedCount++;
  } while (swapped);
  
  steps.push({ array: [...arr], highlights: {}, codeLine: 13 });
  
  // Final step: all sorted
  const finalHighlights: { [index: number]: 'sorted' } = {};
  for(let i=0; i<n; i++) finalHighlights[i] = 'sorted';
  steps.push({
    array: [...arr],
    highlights: finalHighlights,
    codeLine: 14,
  });

  return steps;
}
