'use client';

import React from 'react';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import type { AlgorithmInfo } from '@/lib/algorithms/types';

type InfoPanelProps = {
  info: AlgorithmInfo;
  code: string;
  currentLine?: number;
};

export function InfoPanel({ info, code, currentLine }: InfoPanelProps) {
  const codeLines = code.split('\n');

  return (
    <Card className="h-full flex flex-col shadow-lg">
      <Tabs defaultValue="explanation" className="h-full flex flex-col">
        <TabsList className="m-4">
          <TabsTrigger value="explanation">Explanation</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>
        <TabsContent value="explanation" className="flex-grow p-4 pt-0 min-h-0">
          <ScrollArea className="h-full">
            <h2 className="text-2xl font-headline font-bold mb-4">{info.name}</h2>
            <p className="text-muted-foreground mb-6">{info.description}</p>
            <Accordion type="single" collapsible defaultValue="complexity">
              <AccordionItem value="complexity">
                <AccordionTrigger>Complexity Analysis</AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-2 text-sm">
                    <li className="flex justify-between"><span>Best Case:</span> <span className="font-mono p-1 bg-muted rounded-md">{info.complexity.best}</span></li>
                    <li className="flex justify-between"><span>Average Case:</span> <span className="font-mono p-1 bg-muted rounded-md">{info.complexity.average}</span></li>
                    <li className="flex justify-between"><span>Worst Case:</span> <span className="font-mono p-1 bg-muted rounded-md">{info.complexity.worst}</span></li>
                     <li className="flex justify-between"><span>Space Complexity:</span> <span className="font-mono p-1 bg-muted rounded-md">{info.complexity.space}</span></li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </ScrollArea>
        </TabsContent>
        <TabsContent value="code" className="flex-grow p-4 pt-0 m-0 min-h-0">
          <ScrollArea className="h-full">
            <pre className="text-sm font-code">
              {codeLines.map((line, index) => (
                <div
                  key={index}
                  className={cn(
                    'px-4 py-1 rounded-md transition-colors duration-200',
                    currentLine === index + 1 ? 'bg-primary/20' : 'bg-transparent'
                  )}
                >
                  <span className="w-6 inline-block mr-4 text-right text-muted-foreground">{index + 1}</span>
                  <code>{line}</code>
                </div>
              ))}
            </pre>
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </Card>
  );
}
