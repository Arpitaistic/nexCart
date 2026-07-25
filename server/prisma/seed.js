import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create Admin User
  const adminUser = await prisma.user.create({
    data: {
      phone: '+919999999999',
      email: 'admin@nexcart.com',
      name: 'System Admin',
      role: 'admin',
    },
  });

  // Create Fulfillment Center
  const fc = await prisma.fulfillmentCenter.create({
    data: {
      name: 'BLR-Koramangala-FC1',
      address: '123 Main St, Koramangala, Bangalore',
      lat: 12.9279,
      lng: 77.6271,
      capacity_per_slot: 100,
    },
  });

  // Create Categories
  const fruitsCategory = await prisma.category.create({
    data: {
      name: 'Fruits & Vegetables',
      slug: 'fruits-vegetables',
      icon_url: '/icons/fruits.svg',
      sort_order: 1,
    },
  });

  const snacksCategory = await prisma.category.create({
    data: {
      name: 'Snacks & Munchies',
      slug: 'snacks-munchies',
      icon_url: '/icons/snacks.svg',
      sort_order: 2,
    },
  });

  // Create Seller
  const seller = await prisma.seller.create({
    data: {
      business_name: 'NexCart Fresh',
      status: 'approved',
      commission_rate: 10.0,
      user: {
        create: {
          phone: '+918888888888',
          email: 'seller@nexcart.com',
          name: 'NexCart Seller',
          role: 'seller',
        }
      }
    },
  });

  // Create Products
  const products = [
    {
      seller_id: seller.id,
      category_id: fruitsCategory.id,
      name: 'Organic Bananas, Robusta',
      slug: 'organic-bananas-robusta',
      description: 'Fresh organic bananas directly sourced from farms.',
      brand: 'NexCart Fresh',
      barcode: '8901234567890',
      mrp: 60.00,
      price: 54.00,
      unit: 'g',
      pack_size: '500g',
      dietary_tags: ['vegan', 'organic'],
    },
    {
      seller_id: seller.id,
      category_id: snacksCategory.id,
      name: 'Potato Chips, Salted',
      slug: 'potato-chips-salted',
      description: 'Classic salted potato chips.',
      brand: 'SnackCo',
      barcode: '8900987654321',
      mrp: 20.00,
      price: 20.00,
      unit: 'g',
      pack_size: '60g',
      dietary_tags: ['vegetarian'],
    },
  ];

  for (const p of products) {
    const product = await prisma.product.create({ data: p });
    
    // Add Inventory
    await prisma.inventory.create({
      data: {
        product_id: product.id,
        fulfillment_center_id: fc.id,
        quantity: 100,
        low_stock_threshold: 10,
      }
    });
  }

  console.log('Seeding complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
