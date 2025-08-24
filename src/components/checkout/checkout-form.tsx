'use client';

import * as React from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ScanLine, User, Package, Minus, Plus, ArrowRight, CheckCircle } from 'lucide-react';
import { inventoryItems, students } from '@/lib/mock-data';
import type { InventoryItem, Student } from '@/types';
import { cn } from '@/lib/utils';
import { Separator } from '../ui/separator';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/context/auth-context';

export default function CheckoutForm() {
  const [studentId, setStudentId] = React.useState('');
  const [itemId, setItemId] = React.useState('');
  const [student, setStudent] = React.useState<Student | null>(null);
  const [item, setItem] = React.useState<InventoryItem | null>(null);
  const [quantity, setQuantity] = React.useState(1);
  const [step, setStep] = React.useState(1);

  const { toast } = useToast();
  const { user } = useAuth();

  const handleStudentScan = () => {
    const foundStudent = students.find(s => s.qrCode === studentId || s.id === studentId);
    if (foundStudent) {
      setStudent(foundStudent);
      toast({ title: "Student Found", description: `${foundStudent.name} identified.` });
    } else {
      toast({ variant: "destructive", title: "Student Not Found", description: "Please check the Student ID and try again." });
    }
  };

  const handleItemScan = () => {
    const foundItem = inventoryItems.find(i => i.barcode === itemId || i.id === itemId);
    if (foundItem) {
      setItem(foundItem);
      setQuantity(1);
      toast({ title: "Item Found", description: `${foundItem.name} selected.` });
    } else {
      toast({ variant: "destructive", title: "Item Not Found", description: "Please check the Item Barcode and try again." });
    }
  };

  const reset = () => {
    setStudentId('');
    setItemId('');
    setStudent(null);
    setItem(null);
    setQuantity(1);
    setStep(1);
  };
  
  const completeCheckout = () => {
    setStep(2);
    // Here you would typically update your database
    console.log({
        studentId: student?.id,
        itemId: item?.id,
        quantity,
        storeKeeperId: user?.uid,
        date: new Date().toISOString()
    })
    toast({
        title: "Checkout Complete!",
        description: `${quantity} x ${item?.name} checked out to ${student?.name}.`,
        action: (
            <Button variant="outline" size="sm" onClick={reset}>
                New Checkout
            </Button>
        ),
    });
  }

  if (step === 2) {
    return (
        <Card className="w-full max-w-2xl mx-auto">
            <CardContent className="p-10 text-center flex flex-col items-center">
                <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
                <h2 className="text-2xl font-bold font-headline mb-2">Checkout Successful</h2>
                <p className="text-muted-foreground mb-6">{`You have successfully checked out ${quantity} x ${item?.name} for ${student?.name}.`}</p>
                <Button onClick={reset}>
                    Start New Checkout
                </Button>
            </CardContent>
        </Card>
    )
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">New Checkout</CardTitle>
        <CardDescription>Scan student and item codes to begin.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Student Section */}
        <div className="space-y-2">
          <Label htmlFor="student-id" className="flex items-center gap-2"><User className="w-4 h-4"/>Scan Student QR Code</Label>
          <div className="flex gap-2">
            <Input
              id="student-id"
              placeholder="Enter student ID..."
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              disabled={!!student}
            />
            <Button variant="outline" size="icon" onClick={handleStudentScan} disabled={!!student}>
              <ScanLine className="h-4 w-4" />
            </Button>
          </div>
          {student && (
            <div className="p-3 bg-secondary rounded-md text-sm">
                <p><strong>Student:</strong> {student.name}</p>
                <Button variant="link" size="sm" className="p-0 h-auto" onClick={() => { setStudent(null); setStudentId('')}}>Change</Button>
            </div>
          )}
        </div>

        {/* Item Section */}
        {student && (
        <div className="space-y-2">
          <Label htmlFor="item-id" className="flex items-center gap-2"><Package className="w-4 h-4" />Scan Item Barcode</Label>
          <div className="flex gap-2">
            <Input
              id="item-id"
              placeholder="Enter item barcode..."
              value={itemId}
              onChange={(e) => setItemId(e.target.value)}
              disabled={!student || !!item}
            />
            <Button variant="outline" size="icon" onClick={handleItemScan} disabled={!student || !!item}>
              <ScanLine className="h-4 w-4" />
            </Button>
          </div>
        </div>
        )}
        
        {/* Checkout Details */}
        {item && (
            <Card className="bg-background">
                <CardContent className="p-4">
                    <div className="flex gap-4">
                        <Image src={item.imageUrl} alt={item.name} width={64} height={64} className="rounded-md object-cover" data-ai-hint="product photo"/>
                        <div className="flex-1">
                            <p className="font-bold">{item.name}</p>
                            <p className="text-sm text-muted-foreground">In stock: {item.quantity} {item.quantityType}</p>
                        </div>
                        <Button variant="link" size="sm" className="h-auto self-start p-0" onClick={() => { setItem(null); setItemId(''); }}>Change</Button>
                    </div>
                    <Separator className="my-4" />
                    <div className="flex items-center justify-between">
                        <Label>Quantity</Label>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="icon" onClick={() => setQuantity(q => Math.max(1, q-1))}>
                                <Minus className="h-4 w-4" />
                            </Button>
                            <Input
                                type="number"
                                className="w-16 text-center"
                                value={quantity}
                                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                                max={item.quantity}
                                min={1}
                            />
                            <Button variant="outline" size="icon" onClick={() => setQuantity(q => Math.min(item.quantity, q+1))}>
                                <Plus className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        )}

      </CardContent>
      <CardFooter>
        <Button className="w-full" disabled={!student || !item} onClick={completeCheckout}>
          Complete Checkout <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
