const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const categories = [
  { name: 'Mugs', slug: 'mugs' },
  { name: 'Bowls', slug: 'bowls' },
  { name: 'Vases', slug: 'vases' },
  { name: 'Plates', slug: 'plates' },
  { name: 'Teapots', slug: 'teapots' },
];

const products = [
  // Mugs (categoryId 1)
  { name: 'Ocean Glaze Mug', description: 'A wheel-thrown stoneware mug with a deep ocean-blue reactive glaze. Each sip feels like a wave cresting. Holds 12 oz comfortably, with a handle shaped to fit three fingers.', price: 38.00, imageUrl: '/images/ocean-glaze-mug.svg', categorySlug: 'mugs' },
  { name: 'Speckled Stone Mug', description: 'Warm speckled clay body left partially unglazed on the exterior for a tactile, earthy feel. The interior is lined with a creamy white glaze. Microwave and dishwasher safe.', price: 34.00, imageUrl: '/images/speckled-stone-mug.svg', categorySlug: 'mugs' },
  { name: 'Matte Black Tumbler', description: 'A sleek, modern tumbler in matte black with a subtle texture from the ribbing tool. Perfect for espresso or a short latte. Unglazed exterior, glossy interior.', price: 32.00, imageUrl: '/images/matte-black-tumbler.svg', categorySlug: 'mugs' },
  { name: 'Sunrise Gradient Mug', description: 'Hand-dipped in a gradient glaze that shifts from warm amber at the base to soft cream at the rim — like watching the sun rise over the pottery wheel.', price: 42.00, imageUrl: '/images/sunrise-gradient-mug.svg', categorySlug: 'mugs' },

  // Bowls (categoryId 2)
  { name: 'Ripple Rim Bowl', description: 'A medium serving bowl with an undulating, organic rim pressed by thumb while the clay is still wet. Finished in a satin white glaze with faint celadon pooling in the ripples.', price: 56.00, imageUrl: '/images/ripple-rim-bowl.svg', categorySlug: 'bowls' },
  { name: 'Copper Drip Bowl', description: 'Stoneware bowl glazed in cream with a dramatic copper-oxide drip down one side. The contrast between controlled form and fluid glaze makes each piece one-of-a-kind.', price: 64.00, imageUrl: '/images/copper-drip-bowl.svg', categorySlug: 'bowls' },
  { name: 'Nesting Breakfast Bowls', description: 'A set of three bowls in graduating sizes, each glazed in a different tone from the same clay body — oatmeal, wheat, and honey. Perfect for cereal, soup, and snacks.', price: 78.00, imageUrl: '/images/nesting-breakfast-bowls.svg', categorySlug: 'bowls' },
  { name: 'Shino Glaze Pasta Bowl', description: 'A wide, shallow bowl designed for pasta but equally at home holding a salad or fruit. Traditional shino glaze with warm orange blush where the flame kissed the kiln.', price: 48.00, imageUrl: '/images/shino-pasta-bowl.svg', categorySlug: 'bowls' },

  // Vases (categoryId 3)
  { name: 'Tall Curved Vase', description: 'An elegant floor vase standing 18 inches tall, thrown in two sections and joined. The gentle S-curve silhouette is accentuated by a matte sage green glaze.', price: 120.00, imageUrl: '/images/tall-curved-vase.svg', categorySlug: 'vases' },
  { name: 'Bud Vase Trio', description: 'Three miniature bud vases — one pinched, one coiled, one slab-built — each about 4 inches tall, glazed in complementary shades of turquoise, teal, and moss.', price: 68.00, imageUrl: '/images/bud-vase-trio.svg', categorySlug: 'vases' },
  { name: 'Textured Cylinder Vase', description: 'A medium cylinder vase with deep carved lines running vertically, glazed in a semi-transparent amber that catches light differently in every groove.', price: 85.00, imageUrl: '/images/textured-cylinder-vase.svg', categorySlug: 'vases' },

  // Plates (categoryId 4)
  { name: 'Dinner Plate Set', description: 'A set of four 10-inch dinner plates with a minimal profile and a subtle foot ring. Glazed in warm ivory with a hint of speckle from the stoneware body beneath.', price: 140.00, imageUrl: '/images/dinner-plate-set.svg', categorySlug: 'plates' },
  { name: 'Tapas Plates', description: 'Six small plates, each 6 inches across, perfect for sharing small bites. Mix of glazes — two celadon, two cream, two terracotta — all food-safe and stackable.', price: 96.00, imageUrl: '/images/tapas-plates.svg', categorySlug: 'plates' },
  { name: 'Charger Plate', description: 'A statement charger plate at 13 inches, with a carved geometric border and a deep charcoal glaze. Use it as a base for dinner settings or hang it as wall art.', price: 72.00, imageUrl: '/images/charger-plate.svg', categorySlug: 'plates' },

  // Teapots (categoryId 5)
  { name: 'Round Bellied Teapot', description: 'A classic round teapot with a generous 32 oz capacity, fitted with a hand-pulled spout that pours without a drip. Finished in a warm honey-amber glaze.', price: 150.00, imageUrl: '/images/round-bellied-teapot.svg', categorySlug: 'teapots' },
  { name: 'Side-Handle Kyusu', description: 'Inspired by Japanese kyusu teapots, this side-handled piece holds 18 oz and includes a built-in clay strainer. Matte charcoal exterior, glossy white interior.', price: 130.00, imageUrl: '/images/side-handle-kyusu.svg', categorySlug: 'teapots' },
  { name: 'Mini Gaiwan', description: 'A [redacted]-sized gaiwan for gongfu tea brewing — just 5 oz capacity. The saucer, bowl, and lid each carry a delicate crackle glaze in pale jade green.', price: 58.00, imageUrl: '/images/mini-gaiwan.svg', categorySlug: 'teapots' },
];

async function main() {
  console.log('Seeding database...');

  // Seed categories
  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name },
      create: cat,
    });
  }
  console.log(`Seeded ${categories.length} categories.`);

  // Build a slug -> id map
  const catMap = {};
  for (const cat of categories) {
    const record = await prisma.category.findUnique({ where: { slug: cat.slug } });
    catMap[cat.slug] = record.id;
  }

  // Seed products
  for (const prod of products) {
    const categoryId = catMap[prod.categorySlug];
    await prisma.product.upsert({
      where: { id: products.indexOf(prod) + 1 },
      update: {
        name: prod.name,
        description: prod.description,
        price: prod.price,
        imageUrl: prod.imageUrl,
        categoryId,
      },
      create: {
        name: prod.name,
        description: prod.description,
        price: prod.price,
        imageUrl: prod.imageUrl,
        categoryId,
      },
    });
  }
  console.log(`Seeded ${products.length} products.`);

  console.log('Seed complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
