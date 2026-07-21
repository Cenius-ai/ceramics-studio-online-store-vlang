import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { AddToCartButton } from './AddToCartButton';
import { formatPrice } from '@/lib/utils';

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const productId = parseInt(id, 10);
  if (isNaN(productId)) notFound();

  const product = await prisma.product.findUnique({
    where: { id: productId },
    include: { category: true },
  });

  if (!product) notFound();

  return (
    <div className="min-h-screen bg-background">
      <section className="px-6 lg:px-12 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Image */}
          <div className="aspect-square rounded-card overflow-hidden bg-muted border border-border">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover duotone-img"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center">
            <p className="font-body text-sm font-medium text-accent uppercase tracking-widest mb-3">
              {product.category.name}
            </p>
            <h1 className="font-heading text-3xl lg:text-4xl font-bold text-foreground mb-4">
              {product.name}
            </h1>
            <p className="font-heading text-2xl font-bold text-accent mb-6">
              {formatPrice(product.price)}
            </p>
            <p className="font-body text-base text-muted-foreground leading-relaxed mb-8">
              {product.description}
            </p>

            <AddToCartButton
              productId={product.id}
              name={product.name}
              price={product.price}
              imageUrl={product.imageUrl}
            />

            <div className="mt-10 pt-8 border-t border-border">
              <dl className="space-y-3">
                <div className="flex gap-4">
                  <dt className="font-heading font-semibold text-sm text-foreground w-24">Material</dt>
                  <dd className="font-body text-sm text-muted-foreground">Stoneware clay</dd>
                </div>
                <div className="flex gap-4">
                  <dt className="font-heading font-semibold text-sm text-foreground w-24">Finish</dt>
                  <dd className="font-body text-sm text-muted-foreground">Food‑safe glaze</dd>
                </div>
                <div className="flex gap-4">
                  <dt className="font-heading font-semibold text-sm text-foreground w-24">Care</dt>
                  <dd className="font-body text-sm text-muted-foreground">Dishwasher &amp; microwave safe</dd>
                </div>
                <div className="flex gap-4">
                  <dt className="font-heading font-semibold text-sm text-foreground w-24">Made in</dt>
                  <dd className="font-body text-sm text-muted-foreground">Blue Ridge Mountains, Virginia</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
