import { prisma } from '../../shared/prisma.js';

export const catalogService = {
  async getCategories() {
    return prisma.category.findMany({
      orderBy: { sort_order: 'asc' },
    });
  },

  async getProducts(params = {}) {
    const { categoryId, search, limit = 20, offset = 0 } = params;
    
    const where = {};
    if (categoryId) {
      where.category_id = categoryId;
    }
    if (search) {
      where.name = { contains: search, mode: 'insensitive' };
    }
    where.is_active = true;

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        take: parseInt(limit),
        skip: parseInt(offset),
        include: {
          category: true,
          seller: {
            select: { business_name: true }
          }
        }
      }),
      prisma.product.count({ where })
    ]);

    return { products, total };
  },

  async getProductById(id) {
    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        category: true,
        seller: {
          select: { business_name: true }
        }
      }
    });
    if (!product) throw new Error('Product not found');
    return product;
  }
};
