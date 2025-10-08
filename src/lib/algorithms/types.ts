export type SortingAlgorithmType =
  | 'bubbleSort'
  | 'insertionSort'
  | 'selectionSort'
  | 'mergeSort'
  | 'quickSort';

export type BarState = 'default' | 'comparing' | 'swapping' | 'sorted' | 'pivot';

export type SortingStep = {
  array: number[];
  highlights: { [index: number]: BarState };
  codeLine: number;
};

export type AlgorithmImplementation = (array: number[]) => SortingStep[];

export type AlgorithmInfo = {
  name: string;
  description: string;
  complexity: {
    best: string;
    average: string;
    worst: string;
    space: string;
  };
  code: string;
};
