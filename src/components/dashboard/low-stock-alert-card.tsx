'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import type { InventoryItem } from '@/types';
import { lowStockReasoning, LowStockReasoningOutput } from '@/ai/flows/low-stock-reasoning';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Bot, Zap } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

function AIReasoning({ item }: { item: InventoryItem }) {
  const [reasoning, setReasoning] = useState<LowStockReasoningOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function getReasoning() {
      setIsLoading(true);
      setError(null);
      try {
        const result = await lowStockReasoning({
          itemName: item.name,
          stockLevel: item.quantity,
          minimumThreshold: item.minThreshold,
          upcomingWorkshops: 'Next week: Intro to Arduino, needs 10 units.',
          restockTime: '3-5 business days',
          alternativeItems: item.category === 'Electronics' ? 'Consider Seeed Studio XIAO' : ''
        });
        setReasoning(result);
      } catch (e) {
        console.error(e);
        setError('Failed to get AI reasoning.');
      } finally {
        setIsLoading(false);
      }
    }
    getReasoning();
  }, [item]);

  if (isLoading) {
    return (
      <div className="space-y-2 mt-2 pt-2 border-t">
        <Skeleton className="h-4 w-1/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    );
  }

  if (error || !reasoning) {
    return <p className="text-sm text-destructive mt-2 pt-2 border-t">{error || 'No reasoning available.'}</p>;
  }

  return (
    <div className="mt-3 pt-3 border-t">
      <div className="flex items-center gap-2 text-sm font-semibold text-primary">
        <Bot className="h-4 w-4" />
        <span>AI Assessment</span>
        {reasoning.isCritical && <Badge variant="destructive" className="gap-1"><Zap className="h-3 w-3" /> Critical</Badge>}
      </div>
      <p className="text-sm text-muted-foreground mt-1">{reasoning.reasoning}</p>
    </div>
  );
}

function LowStockCard({ item }: { item: InventoryItem }) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
      <CardHeader className="flex-row gap-4 items-start p-4">
        <div className="relative w-16 h-16 shrink-0">
          <Image
            src={item.imageUrl}
            alt={item.name}
            fill
            className="rounded-md object-cover"
            data-ai-hint="product photo"
          />
        </div>
        <div>
          <CardTitle className="text-lg font-headline">{item.name}</CardTitle>
          <CardDescription>{item.category}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <div className="flex items-center gap-2 text-destructive font-bold">
          <AlertTriangle className="h-5 w-5" />
          <span>
            Stock Low: {item.quantity} / {item.minThreshold} {item.quantityType}
          </span>
        </div>
        <AIReasoning item={item} />
      </CardContent>
    </Card>
  );
}

export function LowStockAlerts({ items }: { items: InventoryItem[] }) {
  return (
    <>
      {items.map((item) => (
        <LowStockCard key={item.id} item={item} />
      ))}
    </>
  );
}
