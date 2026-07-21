import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { ProductCard } from '@/components/ProductCard';
import { CategoryFilter } from '@/components/CategoryFilter';

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  const [products, categories] = await Promise.all([
    category
      ? prisma.product.findMany({
          where: { category: { slug: category } },
          include: { category: true },
          orderBy: { createdAt: 'desc' },
        })
      : prisma.product.findMany({
          include: { category: true },
          orderBy: { createdAt: 'desc' },
        }),
    prisma.category.findMany({ orderBy: { name: 'asc' } }),
  ]);

  return (
    <div className="min-h-screen">
      {/* Hero section — asymmetric composition */}
      <section className="bg-card px-6 lg:px-12 py-16 lg:py-24 border-b border-border">
        <div className="max-w-2xl">
          <p className="font-body text-sm font-medium text-accent uppercase tracking-widest mb-4">
            Handmade Ceramics Studio
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
            Every piece is<br />
            <span className="text-accent">one of a kind</span>
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-lg leading-relaxed">
            Wheel‑thrown stoneware from our mountain studio. Each mug, bowl, and vase
            carries the imprint of the hands that shaped it and the fire that set it.
          </p>
        </div>
      </section>

      {/* Category filter */}
      <section className="px-6 lg:px-12 py-6 border-b border-border bg-background">
        <CategoryFilter categories={categories} activeSlug={category} />
      </section>

      {/* Product grid */}
      <section className="px-6 lg:px-12 py-10 bg-background">
        {products.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-body text-lg text-muted-foreground">
              No products found{category ? ' in this category' : ''}.
            </p>
            {category && (
              <Link href="/" className="inline-block mt-4 px-6 py-3 rounded-btn bg-accent text-on-accent font-heading font-semibold text-sm btn-press">
                View all products
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 stagger">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
