import type { SortingStep, AlgorithmInfo } from './types';

const code = `function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

function merge(left, right) {
  let resultArray = [], leftIndex = 0, rightIndex = 0;
  while (leftIndex < left.length && rightIndex < right.length) {
    if (left[leftIndex] < right[rightIndex]) {
      resultArray.push(left[leftIndex]);
      leftIndex++;
    } else {
      resultArray.push(right[rightIndex]);
      rightIndex++;
    }
  }
  return resultArray
    .concat(left.slice(leftIndex))
    .concat(right.slice(rightIndex));
}`;

export const info: AlgorithmInfo = {
  name: 'Merge Sort',
  description:
    'Merge Sort is an efficient, comparison-based, divide and conquer sorting algorithm. Most implementations produce a stable sort, which means that the order of equal elements is the same in the input and output.',
  complexity: {
    best: 'O(n log n)',
    average: 'O(n log n)',
    worst: 'O(n log n)',
    space: 'O(n)',
  },
  code,
};

export function mergeSort(array: number[]): SortingStep[] {
  const steps: SortingStep[] = [];
  const arr = [...array];

  function merge(
    mainArray: number[],
    start: number,
    mid: number,
    end: number
  ) {
    const leftArr = mainArray.slice(start, mid + 1);
    const rightArr = mainArray.slice(mid + 1, end + 1);
    let i = 0,
      j = 0,
      k = start;

    while (i < leftArr.length && j < rightArr.length) {
      steps.push({
        array: [...mainArray],
        highlights: { [start + i]: 'comparing', [mid + 1 + j]: 'comparing' },
        codeLine: 12,
      });
      if (leftArr[i] <= rightArr[j]) {
        mainArray[k++] = leftArr[i++];
      } else {
        mainArray[k++] = rightArr[j++];
      }
      steps.push({
        array: [...mainArray],
        highlights: { [k - 1]: 'swapping' },
        codeLine: 13,
      });
    }

    while (i < leftArr.length) {
      mainArray[k++] = leftArr[i++];
       steps.push({
        array: [...mainArray],
        highlights: { [k-1]: 'swapping' },
        codeLine: 20,
      });
    }

    while (j < rightArr.length) {
      mainArray[k++] = rightArr[j++];
       steps.push({
        array: [...mainArray],
        highlights: { [k-1]: 'swapping' },
        codeLine: 21,
      });
    }
  }

  function sort(mainArray: number[], start: number, end: number) {
    if (start >= end) return;
    
    steps.push({ array: [...mainArray], highlights: {}, codeLine: 2 });
    const mid = Math.floor((start + end) / 2);
    steps.push({ array: [...mainArray], highlights: {}, codeLine: 3 });
    
    sort(mainArray, start, mid);
    steps.push({ array: [...mainArray], highlights: {}, codeLine: 4 });

    sort(mainArray, mid + 1, end);
    steps.push({ array: [...mainArray], highlights: {}, codeLine: 5 });

    merge(mainArray, start, mid, end);
    steps.push({ array: [...mainArray], highlights: {}, codeLine: 6 });
  }

  sort(arr, 0, arr.length - 1);
  
  const finalHighlights: { [index: number]: 'sorted' } = {};
  for(let i=0; i<arr.length; i++) finalHighlights[i] = 'sorted';
  steps.push({
    array: [...arr],
    highlights: finalHighlights,
    codeLine: 23,
  });

  return steps;
}
