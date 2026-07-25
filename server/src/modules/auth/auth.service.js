import { prisma } from '../../shared/prisma.js';
import crypto from 'crypto';

// In a real app, use bcrypt & jsonwebtoken
export const authService = {
  async register({ email, phone, name, password }) {
    // Mock hash
    const password_hash = crypto.createHash('sha256').update(password).digest('hex');
    const user = await prisma.user.create({
      data: { email, phone, name, password_hash }
    });
    return user;
  },

  async login({ email, password }) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new Error('User not found');
    const password_hash = crypto.createHash('sha256').update(password).digest('hex');
    if (user.password_hash !== password_hash) throw new Error('Invalid credentials');
    
    // Mock JWT token
    const token = Buffer.from(JSON.stringify({ id: user.id, role: user.role })).toString('base64');
    return { user, token };
  }
};
