import Link from 'next/link';
import { formatPrice } from '@/lib/utils';
import type { OrderResult } from '@/lib/orderTypes';

export function OrderConfirmation({ order }: { order: OrderResult }) {
  return (
    <div className="text-center py-8 space-y-6 animate-tick">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent/20">
        <svg className="w-10 h-10 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h2 className="font-heading text-2xl lg:text-3xl font-bold text-foreground">
        Order Confirmed!
      </h2>
      <p className="font-body text-base text-muted-foreground max-w-md mx-auto leading-relaxed">
        {order.message}
      </p>

      <div className="inline-block text-left p-6 rounded-card bg-card border border-border">
        <dl className="space-y-2 font-body text-sm">
          <div className="flex gap-4 justify-between">
            <dt className="text-muted-foreground">Order number</dt>
            <dd className="font-heading font-bold text-foreground tabular-nums">#TNK-{String(order.orderId).padStart(4, '0')}</dd>
          </div>
          <div className="flex gap-4 justify-between">
            <dt className="text-muted-foreground">Total</dt>
            <dd className="font-heading font-bold text-accent tabular-nums">{formatPrice(order.total)}</dd>
          </div>
        </dl>
      </div>

      <div className="pt-4">
        <Link
          href="/"
          className="inline-block px-8 py-3 rounded-btn bg-accent text-on-accent font-heading font-bold text-sm uppercase tracking-wide btn-press hover:brightness-110 transition-all duration-150"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
