'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';

interface CartItem {
  productId: number;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
}

export function CartItemRow({ item }: { item: CartItem }) {
  const { updateQuantity, removeItem } = useCart();
  const lineTotal = item.price * item.quantity;

  return (
    <div className="flex gap-4 p-4 rounded-card bg-card border border-border">
      {/* Image */}
      <Link href={`/products/${item.productId}`} className="shrink-0">
        <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-card overflow-hidden bg-muted border border-border">
          <img
            src={item.imageUrl}
            alt={item.name}
            className="w-full h-full object-cover duotone-img"
          />
        </div>
      </Link>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <Link href={`/products/${item.productId}`} className="hover:text-accent transition-colors">
          <h3 className="font-heading font-semibold text-foreground truncate">{item.name}</h3>
        </Link>
        <p className="font-body text-sm text-muted-foreground">{formatPrice(item.price)}</p>

        <div className="flex items-center gap-3 mt-3">
          {/* Quantity */}
          <div className="flex items-center gap-1" role="group" aria-label={`Quantity for ${item.name}`}>
            <button
              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
              className="w-8 h-8 flex items-center justify-center rounded-btn bg-secondary text-on-secondary font-bold hover:bg-muted transition-colors btn-press"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="w-10 text-center font-heading font-semibold text-sm tabular-nums">
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
              className="w-8 h-8 flex items-center justify-center rounded-btn bg-secondary text-on-secondary font-bold hover:bg-muted transition-colors btn-press"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <button
            onClick={() => removeItem(item.productId)}
            className="ml-auto px-3 py-1 rounded-btn font-heading font-semibold text-xs text-destructive hover:bg-destructive/10 transition-colors"
          >
            Remove
          </button>
        </div>
      </div>

      {/* Line total */}
      <div className="hidden sm:flex items-center shrink-0">
        <span className="font-heading font-bold text-foreground tabular-nums">
          {formatPrice(lineTotal)}
        </span>
      </div>
    </div>
  );
}
