'use client';

import { Package } from 'lucide-react';
import AppHeader from '@/components/layout/app-header';
import InventoryTable from '@/components/inventory/inventory-table';
import { AddItemDialog } from '@/components/inventory/add-item-dialog';
import { inventoryItems } from '@/lib/mock-data';
import withAuth from '@/components/auth/with-auth';

function InventoryPage() {
  return (
    <div>
      <AppHeader
        title="Inventory"
        description="Manage all items available in your workshop."
        icon={Package}
      >
        <AddItemDialog />
      </AppHeader>

      <InventoryTable items={inventoryItems} />
    </div>
  );
}

export default withAuth(InventoryPage);
