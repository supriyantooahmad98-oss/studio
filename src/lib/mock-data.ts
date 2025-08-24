import type { InventoryItem, Student, CheckoutLog, AppUser } from '@/types';

export const inventoryItems: InventoryItem[] = [
  {
    id: 'item-001',
    name: 'Arduino Uno',
    description: 'A microcontroller board based on the ATmega328P.',
    barcode: '8058333491328',
    category: 'Electronics',
    quantity: 12,
    quantityType: 'units',
    minThreshold: 10,
    imageUrl: 'https://placehold.co/400x400.png',
    lastUpdated: '2023-10-26T10:00:00Z',
  },
  {
    id: 'item-002',
    name: 'Raspberry Pi 4',
    description: 'A small single-board computer.',
    barcode: '765756931182',
    category: 'Electronics',
    quantity: 5,
    quantityType: 'units',
    minThreshold: 5,
    imageUrl: 'https://placehold.co/400x400.png',
    lastUpdated: '2023-10-25T14:30:00Z',
  },
  {
    id: 'item-003',
    name: '3D Printer Filament (PLA)',
    description: '1.75mm diameter, 1kg spool, black.',
    barcode: '602401802954',
    category: '3D Printing',
    quantity: 2,
    quantityType: 'kg',
    minThreshold: 3,
    imageUrl: 'https://placehold.co/400x400.png',
    lastUpdated: '2023-10-20T09:00:00Z',
  },
  {
    id: 'item-004',
    name: 'Soldering Iron Kit',
    description: 'Includes soldering iron, stand, and solder.',
    barcode: '4589511162423',
    category: 'Tools',
    quantity: 8,
    quantityType: 'units',
    minThreshold: 5,
    imageUrl: 'https://placehold.co/400x400.png',
    lastUpdated: '2023-10-22T11:00:00Z',
  },
  {
    id: 'item-005',
    name: 'LEDs - Assorted Colors',
    description: 'Pack of 100 assorted color 5mm LEDs.',
    barcode: '1234567890123',
    category: 'Electronics',
    quantity: 85,
    quantityType: 'units',
    minThreshold: 50,
    imageUrl: 'https://placehold.co/400x400.png',
    lastUpdated: '2023-10-26T12:00:00Z',
  },
];

export const students: Student[] = [
  { id: 'stud-01', name: 'Alice Johnson', qrCode: 'student-alice-01' },
  { id: 'stud-02', name: 'Bob Williams', qrCode: 'student-bob-02' },
  { id: 'stud-03', name: 'Charlie Brown', qrCode: 'student-charlie-03' },
  { id: 'stud-04', name: 'Diana Prince', qrCode: 'student-diana-04' },
];

export const storeKeepers: AppUser[] = [
    { id: 'keeper-01', email: 'storekeeper1@cinec.edu', role: 'storekeeper' },
    { id: 'keeper-02', email: 'storekeeper2@cinec.edu', role: 'admin' },
];

export const checkoutLogs: CheckoutLog[] = [
  { id: 'log-001', studentId: 'stud-01', itemId: 'item-001', quantity: 1, date: '2023-10-26T10:15:00Z', storeKeeperId: 'keeper-01' },
  { id: 'log-002', studentId: 'stud-02', itemId: 'item-005', quantity: 10, date: '2023-10-26T10:20:00Z', storeKeeperId: 'keeper-01' },
  { id: 'log-003', studentId: 'stud-01', itemId: 'item-004', quantity: 1, date: '2023-10-25T11:00:00Z', storeKeeperId: 'keeper-01' },
  { id: 'log-004', studentId: 'stud-03', itemId: 'item-002', quantity: 1, date: '2023-10-24T15:00:00Z', storeKeeperId: 'keeper-02' },
  { id: 'log-005', studentId: 'stud-04', itemId: 'item-003', quantity: 1, date: '2023-10-23T13:00:00Z', storeKeeperId: 'keeper-02' },
  { id: 'log-006', studentId: 'stud-02', itemId: 'item-001', quantity: 2, date: '2023-10-22T16:00:00Z', storeKeeperId: 'keeper-01' },
];
