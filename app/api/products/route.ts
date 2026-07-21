import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const categorySlug = searchParams.get('category');

    let products;
    if (categorySlug) {
      const category = await prisma.category.findUnique({
        where: { slug: categorySlug },
      });
      if (!category) {
        return NextResponse.json({ error: 'Category not found' }, { status: 404 });
      }
      products = await prisma.product.findMany({
        where: { categoryId: category.id },
        include: { category: true },
        orderBy: { createdAt: 'desc' },
      });
    } else {
      products = await prisma.product.findMany({
        include: { category: true },
        orderBy: { createdAt: 'desc' },
      });
    }

    return NextResponse.json(products);
  } catch (err) {
    console.error('Failed to fetch products:', err);
    return NextResponse.json({ error: 'Failed to load products' }, { status: 500 });
  }
}
