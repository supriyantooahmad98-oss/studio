'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle, ScanLine, Upload } from 'lucide-react';
import { Textarea } from '../ui/textarea';

export function AddItemDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add New Item
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">Add New Item</DialogTitle>
          <DialogDescription>
            Enter the details for the new inventory item. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Name
            </Label>
            <Input id="name" placeholder="e.g., Arduino Uno" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">
              Description
            </Label>
            <Textarea id="description" placeholder="Item description..." className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="barcode" className="text-right">
              Barcode
            </Label>
            <div className="col-span-3 flex gap-2">
              <Input id="barcode" placeholder="Scan or enter barcode" />
              <Button variant="outline" size="icon">
                <ScanLine className="h-4 w-4" />
                <span className="sr-only">Scan</span>
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="category" className="text-right">
              Category
            </Label>
            <Input id="category" placeholder="e.g., Electronics" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="quantity" className="text-right">
              Quantity
            </Label>
            <div className='col-span-3 grid grid-cols-2 gap-2'>
              <Input id="quantity" type="number" placeholder="10" />
              <Input id="quantity-type" placeholder="units" />
            </div>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="photo" className="text-right">
              Photo
            </Label>
            <div className="col-span-3">
              <Button variant="outline" className="w-full">
                <Upload className="mr-2 h-4 w-4" /> Upload Image
              </Button>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" className="w-full sm:w-auto">Save Item</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
