'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

export function AddToCartButton({
  productId,
  name,
  price,
  imageUrl,
}: {
  productId: number;
  name: string;
  price: number;
  imageUrl: string;
}) {
  const { addItem } = useCart();
  const router = useRouter();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem({ productId, name, price, imageUrl });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const handleBuyNow = () => {
    addItem({ productId, name, price, imageUrl });
    router.push('/checkout');
  };

  return (
    <div className="flex flex-wrap gap-3">
      <button
        onClick={handleAdd}
        className={cn(
          'px-8 py-3 rounded-btn font-heading font-bold text-sm uppercase tracking-wide btn-press',
          'transition-all duration-150',
          added
            ? 'bg-secondary text-on-secondary'
            : 'bg-accent text-on-accent hover:brightness-110'
        )}
        aria-label={`Add ${name} to cart`}
      >
        {added ? '✓ Added!' : 'Add to Cart'}
      </button>
      <button
        onClick={handleBuyNow}
        className="px-8 py-3 rounded-btn font-heading font-bold text-sm uppercase tracking-wide bg-foreground text-background hover:brightness-125 btn-press transition-all duration-150"
      >
        Buy Now
      </button>
    </div>
  );
}
