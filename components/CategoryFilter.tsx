'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';

interface Category {
  id: number;
  name: string;
  slug: string;
}

export function CategoryFilter({
  categories,
  activeSlug,
}: {
  categories: Category[];
  activeSlug?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Category filter">
      <Link
        href="/"
        className={cn(
          'px-4 py-2 rounded-btn font-heading font-semibold text-sm transition-colors duration-150',
          'focus-visible:outline-2 focus-visible:outline-ring',
          !activeSlug
            ? 'bg-accent text-on-accent'
            : 'bg-secondary text-on-secondary hover:bg-muted'
        )}
      >
        All
      </Link>
      {categories.map((cat) => (
        <Link
          key={cat.id}
          href={`/?category=${cat.slug}`}
          className={cn(
            'px-4 py-2 rounded-btn font-heading font-semibold text-sm transition-colors duration-150',
            'focus-visible:outline-2 focus-visible:outline-ring',
            activeSlug === cat.slug
              ? 'bg-accent text-on-accent'
              : 'bg-secondary text-on-secondary hover:bg-muted'
          )}
        >
          {cat.name}
        </Link>
      ))}
    </div>
  );
}
