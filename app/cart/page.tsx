'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { CartItemRow } from '@/components/CartItemRow';
import { formatPrice } from '@/lib/utils';

export default function CartPage() {
  const { items, itemCount, subtotal, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <section className="px-6 lg:px-12 py-20 text-center">
          <h1 className="font-heading text-3xl font-bold text-foreground mb-4">Your Cart</h1>
          <p className="font-body text-lg text-muted-foreground mb-8">
            Your cart is empty. Time to find something beautiful for your home.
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
      <section className="px-6 lg:px-12 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-heading text-3xl font-bold text-foreground">Your Cart</h1>
            <p className="font-body text-sm text-muted-foreground mt-1">
              {itemCount} {itemCount === 1 ? 'item' : 'items'}
            </p>
          </div>
          <button
            onClick={clearCart}
            className="px-4 py-2 rounded-btn font-heading font-semibold text-sm text-destructive hover:bg-destructive/10 transition-colors duration-150"
          >
            Clear Cart
          </button>
        </div>

        {/* Cart items */}
        <div className="space-y-4 mb-10">
          {items.map((item) => (
            <CartItemRow key={item.productId} item={item} />
          ))}
        </div>

        {/* Summary */}
        <div className="border-t border-border pt-6">
          <div className="flex items-center justify-between mb-6">
            <span className="font-heading font-semibold text-lg text-foreground">Subtotal</span>
            <span className="font-heading font-bold text-2xl text-accent">{formatPrice(subtotal)}</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/checkout"
              className="inline-block px-10 py-3 rounded-btn bg-accent text-on-accent font-heading font-bold text-sm uppercase tracking-wide btn-press hover:brightness-110 transition-all duration-150"
            >
              Proceed to Checkout
            </Link>
            <Link
              href="/"
              className="inline-block px-10 py-3 rounded-btn bg-secondary text-on-secondary font-heading font-bold text-sm uppercase tracking-wide btn-press hover:bg-muted transition-colors duration-150"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
