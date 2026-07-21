'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { CheckoutForm } from '@/components/CheckoutForm';
import { OrderConfirmation } from '@/components/OrderConfirmation';
import { formatPrice } from '@/lib/utils';
import type { OrderResult } from '@/lib/orderTypes';
import Link from 'next/link';

export default function CheckoutPage() {
  const { items } = useCart();
  const [orderResult, setOrderResult] = useState<OrderResult | null>(null);

  if (orderResult) {
    return (
      <div className="min-h-screen bg-background">
        <section className="px-6 lg:px-12 py-10 max-w-xl mx-auto">
          <OrderConfirmation order={orderResult} />
        </section>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <section className="px-6 lg:px-12 py-20 text-center">
          <h1 className="font-heading text-3xl font-bold text-foreground mb-4">Checkout</h1>
          <p className="font-body text-lg text-muted-foreground mb-8">
            Your cart is empty. Add some ceramics first!
          </p>
          <Link
            href="/"
            className="inline-block px-8 py-3 rounded-btn bg-accent text-on-accent font-heading font-bold text-sm uppercase tracking-wide btn-press"
          >
            Browse the Collection
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <section className="px-6 lg:px-12 py-10 max-w-xl mx-auto">
        <h1 className="font-heading text-3xl font-bold text-foreground mb-2">Checkout</h1>
        <p className="font-body text-sm text-muted-foreground mb-8">
          {items.length} {items.length === 1 ? 'item' : 'items'} · {formatPrice(items.reduce((s, i) => s + i.price * i.quantity, 0))}
        </p>
        <CheckoutForm onSuccess={setOrderResult} />
      </section>
    </div>
  );
}
