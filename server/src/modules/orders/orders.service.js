import { prisma } from '../../shared/prisma.js';

export const ordersService = {
  async createOrder(userId, data) {
    const { address_id, fulfillment_center_id, items, payment_method } = data;
    
    // In real app, we validate prices, inventory, and create a transaction
    // This is a simplified mock implementation for Phase 4 scaffold

    const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const delivery_fee = subtotal > 500 ? 0 : 49;
    const total = subtotal + delivery_fee;

    const order = await prisma.order.create({
      data: {
        user_id: userId,
        address_id,
        fulfillment_center_id,
        status: 'pending_payment',
        subtotal,
        delivery_fee,
        discount: 0,
        tax: 0,
        total,
        items: {
          create: items.map(item => ({
            product_id: item.product_id,
            seller_id: item.seller_id,
            quantity: item.quantity,
            unit_price: item.price
          }))
        }
      },
      include: {
        items: true
      }
    });

    return order;
  },

  async getOrders(userId) {
    return prisma.order.findMany({
      where: { user_id: userId },
      orderBy: { created_at: 'desc' },
      include: {
        items: {
          include: {
            product: true
          }
        }
      }
    });
  }
};
