'use client';

import React, { useState, useRef, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Shuffle, FileUp, Pencil } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { uploadArrayFromFile } from '@/app/actions';

type ArrayControlsProps = {
  onNewArray: (arr: number[]) => void;
  isSorting: boolean;
};

export function ArrayControls({ onNewArray, isSorting }: ArrayControlsProps) {
  const [size, setSize] = useState(20);
  const [customInput, setCustomInput] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleRandomize = () => {
    const newArray = Array.from({ length: size }, () => Math.floor(Math.random() * 90) + 10);
    onNewArray(newArray);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newArray = customInput
      .split(',')
      .map(s => Number(s.trim()))
      .filter(n => !isNaN(n) && n > 0 && n <= 100);

    if (newArray.length === 0) {
      toast({
        variant: "destructive",
        title: "Invalid Input",
        description: "Please enter comma-separated numbers between 1 and 100.",
      });
      return;
    }
    
    if (newArray.length > 100) {
      toast({
        variant: "destructive",
        title: "Array Too Large",
        description: "Please enter up to 100 numbers.",
      });
      return;
    }

    onNewArray(newArray);
    setCustomInput('');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('arrayFile', file);

    startTransition(async () => {
      const result = await uploadArrayFromFile(formData);
      if (result.error) {
        toast({
          variant: "destructive",
          title: "File Upload Error",
          description: result.error,
        });
      } else if (result.data) {
        onNewArray(result.data);
        toast({
          title: "Success",
          description: "Array loaded from file.",
        });
      }
    });

    // Reset file input
    e.target.value = '';
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
      <div className="flex flex-col gap-2">
        <Label htmlFor="array-size">Random Array</Label>
        <div className="flex gap-2">
          <Input
            id="array-size"
            type="number"
            value={size}
            onChange={e => setSize(Math.max(2, Math.min(100, Number(e.target.value))))}
            min="2"
            max="100"
            className="w-20"
            disabled={isSorting || isPending}
          />
          <Button onClick={handleRandomize} disabled={isSorting || isPending}>
            <Shuffle className="mr-2" />
            Generate
          </Button>
        </div>
      </div>
      <form onSubmit={handleCustomSubmit} className="flex flex-col gap-2">
        <Label htmlFor="custom-array">Custom Array (e.g. 5,3,8)</Label>
        <div className="flex gap-2">
          <Input
            id="custom-array"
            placeholder="1, 23, 4, ..."
            value={customInput}
            onChange={e => setCustomInput(e.target.value)}
            disabled={isSorting || isPending}
          />
          <Button type="submit" disabled={isSorting || isPending}>
            <Pencil className="mr-2" />
            Set
          </Button>
        </div>
      </form>
      <div className="flex flex-col gap-2">
        <Label>From File</Label>
        <div>
          <Button onClick={() => fileInputRef.current?.click()} className="w-full" disabled={isSorting || isPending}>
            <FileUp className="mr-2" />
            {isPending ? 'Uploading...' : 'Upload File'}
          </Button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept=".txt,.csv"
            disabled={isSorting || isPending}
          />
        </div>
      </div>
    </div>
  );
}
