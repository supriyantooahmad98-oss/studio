'use client';
import { ShoppingCart } from 'lucide-react';
import AppHeader from '@/components/layout/app-header';
import CheckoutForm from '@/components/checkout/checkout-form';
import withAuth from '@/components/auth/with-auth';

function CheckoutPage() {
  return (
    <div>
      <AppHeader
        title="Checkout"
        description="Process item checkouts for students quickly and efficiently."
        icon={ShoppingCart}
      />
      <CheckoutForm />
    </div>
  );
}

export default withAuth(CheckoutPage);
