import type { SortingStep, AlgorithmInfo } from './types';

const code = `function selectionSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }
    if (minIndex !== i) {
      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
    }
  }
  return arr;
}`;

export const info: AlgorithmInfo = {
  name: 'Selection Sort',
  description:
    'Selection sort is an in-place comparison sorting algorithm. It has an O(n²) time complexity, which makes it inefficient on large lists, and generally performs worse than the similar insertion sort.',
  complexity: {
    best: 'O(n²)',
    average: 'O(n²)',
    worst: 'O(n²)',
    space: 'O(1)',
  },
  code,
};

function getSortedHighlights(end: number): { [key: number]: 'sorted' } {
    const highlights: { [key: number]: 'sorted' } = {};
    for (let k = 0; k < end; k++) {
      highlights[k] = 'sorted';
    }
    return highlights;
  }

export function selectionSort(array: number[]): SortingStep[] {
  const steps: SortingStep[] = [];
  const arr = [...array];
  const n = arr.length;

  steps.push({ array: [...arr], highlights: {}, codeLine: 1 });

  for (let i = 0; i < n - 1; i++) {
    steps.push({ array: [...arr], highlights: getSortedHighlights(i), codeLine: 3 });

    let minIndex = i;
    steps.push({
      array: [...arr],
      highlights: { ...getSortedHighlights(i), [minIndex]: 'comparing' },
      codeLine: 4,
    });

    for (let j = i + 1; j < n; j++) {
      steps.push({
        array: [...arr],
        highlights: { ...getSortedHighlights(i), [minIndex]: 'comparing', [j]: 'comparing' },
        codeLine: 5,
      });

      if (arr[j] < arr[minIndex]) {
        steps.push({
          array: [...arr],
          highlights: { ...getSortedHighlights(i), [minIndex]: 'comparing', [j]: 'comparing' },
          codeLine: 6,
        });
        minIndex = j;
        steps.push({
          array: [...arr],
          highlights: { ...getSortedHighlights(i), [minIndex]: 'comparing', [j]: 'comparing' },
          codeLine: 7,
        });
      }
    }

    steps.push({
      array: [...arr],
      highlights: { ...getSortedHighlights(i), [minIndex]: 'swapping', [i]: 'swapping' },
      codeLine: 10,
    });
    if (minIndex !== i) {
      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
      steps.push({
        array: [...arr],
        highlights: { ...getSortedHighlights(i), [minIndex]: 'swapping', [i]: 'swapping' },
        codeLine: 11,
      });
    }
  }

  const finalHighlights: { [index: number]: 'sorted' } = {};
  for(let i=0; i<n; i++) finalHighlights[i] = 'sorted';

  steps.push({
    array: [...arr],
    highlights: finalHighlights,
    codeLine: 14,
  });

  return steps;
}
