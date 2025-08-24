'use client';
import { BarChart3 } from 'lucide-react';
import AppHeader from '@/components/layout/app-header';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { InventoryReportTable } from '@/components/reports/inventory-report-table';
import { StudentReportTable } from '@/components/reports/student-report-table';
import withAuth from '@/components/auth/with-auth';

function ReportsPage() {
  return (
    <div>
      <AppHeader
        title="Reports"
        description="View detailed reports on item and student activity."
        icon={BarChart3}
      />
      <Tabs defaultValue="inventory">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
          <TabsTrigger value="inventory">Inventory Usage</TabsTrigger>
          <TabsTrigger value="student">Student Activity</TabsTrigger>
        </TabsList>
        <TabsContent value="inventory">
          <Card>
            <CardContent className="p-4 md:p-6">
              <h3 className="text-xl font-headline font-semibold mb-4">Inventory Usage Report</h3>
              <InventoryReportTable />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="student">
          <Card>
            <CardContent className="p-4 md:p-6">
              <h3 className="text-xl font-headline font-semibold mb-4">Student Activity Report</h3>
              <StudentReportTable />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default withAuth(ReportsPage);
