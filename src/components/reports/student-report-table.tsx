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
import { inventoryItems, checkoutLogs, students } from '@/lib/mock-data';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

export function StudentReportTable() {
  const reportData = useMemo(() => {
    return students.map((student) => {
      const studentLogs = checkoutLogs.filter(
        (log) => log.studentId === student.id
      );
      const checkoutCount = studentLogs.length;
      const itemsUsed = studentLogs.map((log) => {
        const item = inventoryItems.find((i) => i.id === log.itemId);
        return item ? `${log.quantity}x ${item.name}` : 'Unknown Item';
      });

      return {
        ...student,
        checkoutCount,
        itemsUsed,
      };
    }).sort((a,b) => b.checkoutCount - a.checkoutCount);
  }, []);

  return (
    <div className="border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Student</TableHead>
            <TableHead className="w-[200px]">Total Checkouts</TableHead>
            <TableHead>Items Used</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {reportData.map((student) => (
            <TableRow key={student.id}>
              <TableCell className="font-medium">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>
                      {student.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </AvatarFallback>
                  </Avatar>
                  <span>{student.name}</span>
                </div>
              </TableCell>
              <TableCell>{student.checkoutCount} checkouts</TableCell>
              <TableCell>
                <div className="flex flex-wrap gap-1">
                  {student.itemsUsed.slice(0, 3).map((item, index) => (
                    <Badge key={index} variant="secondary">
                      {item}
                    </Badge>
                  ))}
                  {student.itemsUsed.length > 3 && (
                    <Badge variant="outline">+{student.itemsUsed.length - 3} more</Badge>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
