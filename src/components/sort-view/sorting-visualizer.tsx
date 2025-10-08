'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { algorithms, algorithmInfo, algorithmOptions } from '@/lib/algorithms';
import type { SortingAlgorithmType, SortingStep } from '@/lib/algorithms/types';
import { VisualizerCanvas } from './visualizer-canvas';
import { VisualizerControls } from './visualizer-controls';
import { ArrayControls } from './array-controls';
import { InfoPanel } from './info-panel';
import { Code, Settings } from 'lucide-react';

const DEFAULT_ALGORITHM: SortingAlgorithmType = 'bubbleSort';
const DEFAULT_ARRAY_SIZE = 20;

function generateRandomArray(size: number): number[] {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 90) + 10);
}

export function SortingVisualizer() {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<SortingAlgorithmType>(DEFAULT_ALGORITHM);
  const [array, setArray] = useState<number[]>(() => generateRandomArray(DEFAULT_ARRAY_SIZE));
  const [steps, setSteps] = useState<SortingStep[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(50);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const generateSteps = useCallback((newArray: number[], algo: SortingAlgorithmType) => {
    const newSteps = algorithms[algo]([...newArray]);
    setSteps(newSteps);
    setCurrentStep(0);
  }, []);

  useEffect(() => {
    generateSteps(array, selectedAlgorithm);
  }, [array, selectedAlgorithm, generateSteps]);

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setCurrentStep(prev => {
          if (prev < steps.length - 1) {
            return prev + 1;
          }
          setIsPlaying(false);
          return prev;
        });
      }, 205 - speed * 2);
      return () => clearInterval(interval);
    }
  }, [isPlaying, steps, speed]);

  const handleAlgorithmChange = (value: string) => {
    setSelectedAlgorithm(value as SortingAlgorithmType);
    setIsPlaying(false);
  };
  
  const handleNewArray = (newArray: number[]) => {
    setArray(newArray);
    setIsPlaying(false);
  };
  
  const currentVisualization = useMemo(() => steps[currentStep] || { array, highlights: {} }, [currentStep, steps, array]);

  if (!isMounted) {
    return null;
  }

  return (
    <div className="flex flex-col h-screen max-h-screen text-foreground bg-background overflow-hidden">
      <header className="flex-shrink-0 p-4 border-b flex items-center justify-between gap-4 bg-card">
        <h1 className="text-2xl font-headline font-bold text-primary">SortView</h1>
        <div className="w-full max-w-xs">
          <Select value={selectedAlgorithm} onValueChange={handleAlgorithmChange}>
            <SelectTrigger>
                <Settings className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Select an algorithm" />
            </SelectTrigger>
            <SelectContent>
              {algorithmOptions.map(option => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </header>

      <div className="flex-grow grid md:grid-cols-3 gap-6 p-6 overflow-hidden">
        <main className="md:col-span-2 flex flex-col gap-6 h-full overflow-hidden">
          <Card className="flex-grow flex flex-col overflow-hidden shadow-lg">
            <CardContent className="p-4 flex-grow flex items-center justify-center">
              <VisualizerCanvas 
                array={currentVisualization.array}
                highlights={currentVisualization.highlights}
              />
            </CardContent>
          </Card>
          <Card className="flex-shrink-0 shadow-lg">
            <CardContent className="p-4 space-y-4">
              <VisualizerControls
                isPlaying={isPlaying}
                onPlayPause={() => setIsPlaying(!isPlaying)}
                onNext={() => setCurrentStep(prev => Math.min(prev + 1, steps.length - 1))}
                onPrev={() => setCurrentStep(prev => Math.max(0, prev - 1))}
                onReset={() => setCurrentStep(0)}
                speed={speed}
                onSpeedChange={val => setSpeed(val[0])}
                canNext={currentStep < steps.length - 1}
                canPrev={currentStep > 0}
              />
              <ArrayControls onNewArray={handleNewArray} isSorting={isPlaying} />
            </CardContent>
          </Card>
        </main>

        <aside className="md:col-span-1 flex flex-col min-h-0 h-full">
          <InfoPanel
            info={algorithmInfo[selectedAlgorithm]}
            code={algorithmInfo[selectedAlgorithm].code}
            currentLine={steps[currentStep]?.codeLine}
          />
        </aside>
      </div>
    </div>
  );
}
