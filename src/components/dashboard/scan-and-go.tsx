'use client';
import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ScanLine, User, Package, ArrowRight, CheckCircle, XCircle } from 'lucide-react';
import { inventoryItems, students } from '@/lib/mock-data';
import type { InventoryItem, Student } from '@/types';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';


export function ScanAndGo() {
    const [scannedId, setScannedId] = React.useState('');
    const [student, setStudent] = React.useState<Student | null>(null);
    const [item, setItem] = React.useState<InventoryItem | null>(null);
    const [error, setError] = React.useState<string | null>(null);
    const router = useRouter();
    const { user } = useAuth();

    const { toast } = useToast();

    const handleScan = () => {
        setError(null);
        const foundStudent = students.find(s => s.qrCode === scannedId || s.id === scannedId);
        if(foundStudent) {
            if(student) {
                // If a student is already scanned, this is probably an accidental double scan
                toast({ title: "Student Already Scanned", description: `Waiting for item scan for ${student.name}.` });
                setScannedId('');
                return;
            }
            setStudent(foundStudent);
            toast({ title: "Student Scanned", description: `${foundStudent.name} identified.` });
            setScannedId(''); // Reset for next scan
            return;
        }

        const foundItem = inventoryItems.find(i => i.barcode === scannedId || i.id === scannedId);
        if(foundItem) {
            if(!student) {
                 toast({ variant: "destructive", title: "Scan Student First", description: "Please scan a student ID before scanning an item." });
                 setScannedId('');
                 return;
            }
            setItem(foundItem);
            // Instant checkout
             console.log({
                studentId: student?.id,
                itemId: foundItem.id,
                quantity: 1,
                storeKeeperId: user?.uid,
                date: new Date().toISOString()
            })
             toast({
                title: "Checkout Complete!",
                description: `1 x ${foundItem.name} checked out to ${student.name}.`,
                 action: (
                    <Button variant="outline" size="sm" onClick={() => router.push('/checkout')}>
                        View Details
                    </Button>
                ),
            });
            // Reset for next transaction
            reset();


        }
        
        if(!foundStudent && !foundItem) {
             toast({ variant: "destructive", title: "Not Found", description: "The scanned code does not match any student or item." });
        }
        
        setScannedId('');
    }

    const reset = () => {
        setStudent(null);
        setItem(null);
        setScannedId('');
        setError(null);
    }


    return (
        <Card>
            <CardHeader>
                <CardTitle>Scan &amp; Go</CardTitle>
                <CardDescription>Quickly checkout items by scanning codes.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="scan-input" className="flex items-center gap-2"><ScanLine className="w-4 h-4" />Scan Barcode or QR Code</Label>
                        <div className="flex gap-2">
                            <Input
                                id="scan-input"
                                placeholder="Click and start scanning..."
                                value={scannedId}
                                onChange={(e) => setScannedId(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleScan()}
                                autoFocus
                            />
                             <Button onClick={handleScan}>
                                Enter
                            </Button>
                        </div>
                    </div>
                     <Card className="border-dashed">
                        <CardContent className="p-4 space-y-3">
                             <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <User className="w-5 h-5"/>
                                    <span className="font-semibold">Student</span>
                                </div>
                                {student ? (
                                    <div className="flex items-center gap-2 text-green-600">
                                        <CheckCircle className="w-5 h-5" />
                                        <span className="font-bold">{student.name}</span>
                                    </div>
                                ): (
                                    <span className="text-sm text-muted-foreground italic">Waiting for scan...</span>
                                )}
                            </div>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <Package className="w-5 h-5"/>
                                    <span className="font-semibold">Item</span>
                                </div>
                                 {!student ? (
                                     <span className="text-sm text-muted-foreground italic">Scan student first</span>
                                 ) : item ? (
                                    <div className="flex items-center gap-2 text-green-600">
                                        <CheckCircle className="w-5 h-5" />
                                        <span className="font-bold">{item.name}</span>
                                    </div>
                                ) : (
                                    <span className="text-sm text-muted-foreground italic">Waiting for scan...</span>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    { (student || item) &&
                    <Button variant="outline" className="w-full" onClick={reset}>
                        <XCircle className="mr-2"/>
                        Cancel &amp; Reset
                    </Button>
                    }
                </div>
            </CardContent>
        </Card>
    )
}
