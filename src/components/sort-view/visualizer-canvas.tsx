'use client';

import { BarState } from '@/lib/algorithms/types';
import { cn } from '@/lib/utils';

type VisualizerCanvasProps = {
  array: number[];
  highlights: { [index: number]: BarState };
};

export function VisualizerCanvas({ array, highlights }: VisualizerCanvasProps) {
  const getBarColor = (state: BarState | undefined) => {
    switch (state) {
      case 'comparing': return 'bg-accent';
      case 'swapping': return 'bg-destructive';
      case 'pivot': return 'bg-green-500';
      case 'sorted': return 'bg-chart-2';
      default: return 'bg-primary';
    }
  };

  const maxVal = Math.max(...array, 1);

  return (
    <div className="w-full h-full flex justify-center items-end gap-1 transition-all duration-300 ease-in-out">
      {array.map((value, index) => (
        <div
          key={index}
          className={cn(
            'w-full rounded-t-sm text-center text-xs font-bold text-primary-foreground transition-all duration-300',
            getBarColor(highlights[index])
          )}
          style={{ height: `${(value / maxVal) * 100}%` }}
        >
          {array.length <= 30 && <span className="opacity-70">{value}</span>}
        </div>
      ))}
    </div>
  );
}
