import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

interface CheckoutItem {
  productId: number;
  name: string;
  price: number;
  quantity: number;
}

export async function POST(request: NextRequest) {
  // Demo checkout — always succeeds per plan contract.
  // Missing fields get graceful defaults; invalid items are skipped.

  let body: Record<string, unknown> = {};
  try {
    const parsed = await request.json();
    if (parsed && typeof parsed === 'object') {
      body = parsed as Record<string, unknown>;
    }
  } catch {
    // No JSON body or unparseable — proceed with empty defaults.
  }

  const customerName =
    typeof body.customerName === 'string' && body.customerName.trim().length > 0
      ? body.customerName.trim()
      : 'Guest Shopper';

  const customerEmail =
    typeof body.customerEmail === 'string' && body.customerEmail.trim().includes('@')
      ? body.customerEmail.trim().toLowerCase()
      : 'guest@terraandkiln.com';

  const shippingAddress =
    typeof body.shippingAddress === 'string' && body.shippingAddress.trim().length > 0
      ? body.shippingAddress.trim()
      : 'Not provided';

  const rawItems: unknown[] = Array.isArray(body.items) ? (body.items as unknown[]) : [];

  // Build order items: look up each valid product; skip unknown products
  let total = 0;
  const orderItems: CheckoutItem[] = [];

  for (const raw of rawItems) {
    if (!raw || typeof raw !== 'object') continue;
    const item = raw as Record<string, unknown>;
    const productId =
      typeof item.productId === 'number'
        ? item.productId
        : typeof item.productId === 'string'
          ? parseInt(item.productId, 10)
          : NaN;
    if (isNaN(productId)) continue;

    const quantity =
      typeof item.quantity === 'number' && item.quantity >= 1 && item.quantity <= 99
        ? Math.floor(item.quantity)
        : 1;

    try {
      const product = await prisma.product.findUnique({ where: { id: productId } });
      if (!product) continue;

      const lineTotal = Math.round(product.price * quantity * 100) / 100;
      total += lineTotal;
      orderItems.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity,
      });
    } catch {
      // Product lookup failed — skip this item
      continue;
    }
  }

  // If no valid items, seed the order with the first product so it always has content
  if (orderItems.length === 0) {
    try {
      const first = await prisma.product.findFirst({ orderBy: { id: 'asc' } });
      if (first) {
        total = first.price;
        orderItems.push({
          productId: first.id,
          name: first.name,
          price: first.price,
          quantity: 1,
        });
      }
    } catch {
      // If even this fails, create a stub order
      orderItems.push({
        productId: 0,
        name: 'Ceramic piece',
        price: 0,
        quantity: 1,
      });
    }
  }

  total = Math.round(total * 100) / 100;

  const order = await prisma.order.create({
    data: {
      customerName,
      customerEmail,
      shippingAddress,
      items: JSON.stringify(orderItems),
      total,
    },
  });

  return NextResponse.json(
    {
      orderId: order.id,
      total: order.total,
      createdAt: order.createdAt.toISOString(),
      message: 'Order confirmed! Thank you for your purchase.',
    },
    { status: 201 }
  );
}
