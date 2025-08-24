'use client';

import Image from 'next/image';
import type { InventoryItem } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';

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
