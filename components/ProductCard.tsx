import Link from 'next/link';
import { cn, formatPrice } from '@/lib/utils';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: { id: number; name: string; slug: string };
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.id}`}
      className={cn(
        'group block rounded-card overflow-hidden bg-card border border-border',
        'transition-colors duration-150 hover:border-accent',
        'focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2'
      )}
    >
      {/* Product image */}
      <div className="aspect-square overflow-hidden bg-muted relative">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover duotone-img group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute top-3 left-3">
          <span className="inline-block px-3 py-1 text-xs font-heading font-semibold rounded-full bg-secondary text-on-secondary">
            {product.category.name}
          </span>
        </div>
      </div>

      {/* Product info */}
      <div className="p-5">
        <h3 className="font-heading font-semibold text-lg text-foreground group-hover:text-accent transition-colors duration-150">
          {product.name}
        </h3>
        <p className="font-body text-sm text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
          {product.description}
        </p>
        <p className="font-heading font-bold text-xl text-accent mt-3">
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );
}
