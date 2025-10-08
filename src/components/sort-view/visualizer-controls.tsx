'use client';

import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Play, Pause, StepBack, StepForward, RotateCcw, FastForward } from 'lucide-react';

type VisualizerControlsProps = {
  isPlaying: boolean;
  onPlayPause: () => void;
  onNext: () => void;
  onPrev: () => void;
  onReset: () => void;
  speed: number;
  onSpeedChange: (value: number[]) => void;
  canNext: boolean;
  canPrev: boolean;
};

export function VisualizerControls({
  isPlaying,
  onPlayPause,
  onNext,
  onPrev,
  onReset,
  speed,
  onSpeedChange,
  canNext,
  canPrev
}: VisualizerControlsProps) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={onPrev} disabled={!canPrev || isPlaying}>
          <StepBack className="h-5 w-5" />
        </Button>
        <Button variant="outline" size="icon" onClick={onPlayPause} className="w-12 h-12 rounded-full shadow-md">
          {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
        </Button>
        <Button variant="ghost" size="icon" onClick={onNext} disabled={!canNext || isPlaying}>
          <StepForward className="h-5 w-5" />
        </Button>
         <Button variant="ghost" size="icon" onClick={onReset} disabled={isPlaying}>
          <RotateCcw className="h-5 w-5" />
        </Button>
      </div>

      <div className="flex items-center gap-4 w-full sm:w-auto sm:min-w-48">
        <FastForward className="h-5 w-5 text-muted-foreground" />
        <Slider
          value={[speed]}
          onValueChange={onSpeedChange}
          max={100}
          step={1}
          disabled={isPlaying}
        />
      </div>
    </div>
  );
}
