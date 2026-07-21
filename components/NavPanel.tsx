'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Shop' },
  { href: '/about', label: 'About' },
  { href: '/cart', label: 'Cart' },
];

export function NavPanel() {
  const pathname = usePathname();
  const { itemCount } = useCart();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <aside className="lg:fixed lg:top-0 lg:left-0 lg:w-1/2 lg:h-screen bg-card border-b lg:border-b-0 lg:border-r border-border flex flex-col p-6 lg:p-10 z-10">
      {/* Brand */}
      <div className="mb-8 lg:mb-16">
        <Link href="/" className="inline-block group">
          <h1 className="font-heading text-2xl lg:text-4xl font-bold tracking-tight text-foreground">
            Terra<span className="text-accent">&</span>Kiln
          </h1>
          <p className="font-body text-sm text-muted-foreground mt-1 lg:mt-2">
            Handmade ceramics from our mountain studio
          </p>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex lg:flex-col gap-1 lg:gap-2 mb-auto" aria-label="Main navigation">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              'relative px-4 py-2 lg:py-3 rounded-btn font-heading font-semibold text-sm lg:text-base transition-colors duration-150',
              'hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring',
              isActive(link.href)
                ? 'bg-secondary text-on-secondary'
                : 'text-foreground'
            )}
          >
            {link.label}
            {link.href === '/cart' && itemCount > 0 && (
              <span className="absolute -top-1 -right-1 lg:static lg:ml-2 inline-flex items-center justify-center w-5 h-5 text-xs font-bold rounded-full bg-accent text-on-accent animate-tick">
                {itemCount}
              </span>
            )}
          </Link>
        ))}
      </nav>

      {/* Studio statement */}
      <div className="hidden lg:block mt-12 pt-8 border-t border-border">
        <p className="font-body text-sm text-muted-foreground leading-relaxed italic">
          &ldquo;Every piece carries the memory of the wheel, the heat of the kiln, and the hands that shaped it.&rdquo;
        </p>
        <p className="font-body text-xs text-muted-foreground mt-3">
          — Terra &amp; Kiln Studio, est. 2018
        </p>
      </div>
    </aside>
  );
}
