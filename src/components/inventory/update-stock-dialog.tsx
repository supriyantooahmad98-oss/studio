'use client';

import type { InventoryItem } from '@/types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface UpdateStockDialogProps {
  item: InventoryItem;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export function UpdateStockDialog({
  item,
  isOpen,
  setIsOpen,
}: UpdateStockDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">Update Stock</DialogTitle>
          <DialogDescription>
            Update the stock level for <span className="font-semibold text-primary">{item.name}</span>.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">
              Current
            </Label>
            <p className="col-span-3 font-bold">{item.quantity} {item.quantityType}</p>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="new-quantity" className="text-right">
              New Quantity
            </Label>
            <Input
              id="new-quantity"
              type="number"
              defaultValue={item.quantity}
              className="col-span-3"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
          <Button type="submit">Update Stock</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
