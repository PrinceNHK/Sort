import type {
  SortingAlgorithmType,
  AlgorithmInfo,
  AlgorithmImplementation,
} from './types';
import { bubbleSort, info as bubbleSortInfo } from './bubbleSort';
import { insertionSort, info as insertionSortInfo } from './insertionSort';
import { selectionSort, info as selectionSortInfo } from './selectionSort';
import { mergeSort, info as mergeSortInfo } from './mergeSort';
import { quickSort, info as quickSortInfo } from './quickSort';

export const algorithms: { [key in SortingAlgorithmType]: AlgorithmImplementation } = {
  bubbleSort,
  insertionSort,
  selectionSort,
  mergeSort,
  quickSort,
};

export const algorithmOptions = [
  { value: 'bubbleSort', label: 'Bubble Sort' },
  { value: 'insertionSort', label: 'Insertion Sort' },
  { value: 'selectionSort', label: 'Selection Sort' },
  { value: 'mergeSort', label: 'Merge Sort' },
  { value: 'quickSort', label: 'Quick Sort' },
];

export const algorithmInfo: { [key in SortingAlgorithmType]: AlgorithmInfo } = {
  bubbleSort: bubbleSortInfo,
  insertionSort: insertionSortInfo,
  selectionSort: selectionSortInfo,
  mergeSort: mergeSortInfo,
  quickSort: quickSortInfo,
};
