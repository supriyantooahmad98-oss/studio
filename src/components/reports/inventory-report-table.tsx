'use client';

import { useMemo } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { inventoryItems, checkoutLogs } from '@/lib/mock-data';
import { Progress } from '../ui/progress';

export function InventoryReportTable() {
  const reportData = useMemo(() => {
    return inventoryItems.map((item) => {
      const checkouts = checkoutLogs.filter((log) => log.itemId === item.id);
      const usageCount = checkouts.length;
      const totalQuantityCheckedOut = checkouts.reduce(
        (sum, log) => sum + log.quantity,
        0
      );
      const stockPercentage = (item.quantity / (item.quantity + totalQuantityCheckedOut)) * 100;

      return {
        ...item,
        usageCount,
        stockPercentage,
      };
    }).sort((a,b) => b.usageCount - a.usageCount);
  }, []);

  return (
    <div className="border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Item</TableHead>
            <TableHead className="w-[200px]">Stock Level</TableHead>
            <TableHead className="text-right">Usage Frequency</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {reportData.map((item) => (
            <TableRow key={item.id}>
              <TableCell className="font-medium">{item.name}</TableCell>
              <TableCell>
                <div className='flex items-center gap-2'>
                  <Progress value={item.stockPercentage} className="h-2 w-24" />
                  <span className='text-sm text-muted-foreground'>{item.quantity} / {item.minThreshold}</span>
                </div>
              </TableCell>
              <TableCell className="text-right">{item.usageCount} checkouts</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
