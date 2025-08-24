
'use client';
import {
  Package,
  Users,
  AlertTriangle,
  ClipboardList,
} from 'lucide-react';
import AppHeader from '@/components/layout/app-header';
import SummaryCard from '@/components/dashboard/summary-card';
import { LowStockAlerts } from '@/components/dashboard/low-stock-alert-card';
import { inventoryItems, students, checkoutLogs } from '@/lib/mock-data';
import { ScanAndGo } from '@/components/dashboard/scan-and-go';
import withAuth from '@/components/auth/with-auth';

function DashboardPage() {
  const lowStockItems = inventoryItems.filter(
    (item) => item.quantity <= item.minThreshold
  );

  const totalItems = inventoryItems.length;
  const totalStudents = students.length;
  const itemsNeedingRestock = lowStockItems.length;
  const totalCheckouts = checkoutLogs.length;

  return (
    <div>
      <AppHeader
        title="Dashboard"
        description="A quick overview of your workshop's inventory."
      />
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
           <h2 className="text-2xl font-bold font-headline text-primary">
            Quick Actions
          </h2>
          <ScanAndGo />
        </div>
        <div>
           <h2 className="text-2xl font-bold font-headline text-primary mb-4">
            Statistics
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <SummaryCard
              title="Total Items"
              value={totalItems.toString()}
              icon={Package}
            />
            <SummaryCard
              title="Total Students"
              value={totalStudents.toString()}
              icon={Users}
            />
            <SummaryCard
              title="Needs Restock"
              value={itemsNeedingRestock.toString()}
              icon={AlertTriangle}
              variant={itemsNeedingRestock > 0 ? 'destructive' : 'default'}
            />
            <SummaryCard
              title="Total Checkouts"
              value={totalCheckouts.toString()}
              icon={ClipboardList}
            />
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-bold font-headline text-primary mb-4">
          Low Stock Alerts
        </h2>
        {lowStockItems.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <LowStockAlerts items={lowStockItems} />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg bg-card text-center">
            <Package className="w-12 h-12 text-muted-foreground" />
            <h3 className="mt-4 text-xl font-semibold text-muted-foreground">
              All items are well-stocked!
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              No items are currently below their minimum threshold.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default withAuth(DashboardPage);
