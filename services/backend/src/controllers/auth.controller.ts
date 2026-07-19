import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import Admin from '../models/Admin';
import redisClient from '../config/redis';

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretjwtkey';
const JWT_EXPIRES_IN = '15m'; // Short lived access token
const REFRESH_TOKEN_EXPIRES_IN = 7 * 24 * 60 * 60; // 7 days in seconds

const generateTokens = async (userId: string, role: string) => {
  const accessToken = jwt.sign({ id: userId, role }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
  const refreshToken = jwt.sign({ id: userId, role }, JWT_SECRET, { expiresIn: '7d' });
  
  // Store refresh token in Redis
  await redisClient.setEx(`refresh_token:${userId}`, REFRESH_TOKEN_EXPIRES_IN, refreshToken);
  
  return { accessToken, refreshToken };
};

export const registerUser = async (req: Request, res: Response) => {
  try {
    const { firstName, lastName, email, password } = req.body;
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
    });

    const tokens = await generateTokens(newUser._id.toString(), 'user');

    res.status(201).json({
      message: 'User registered successfully',
      user: { id: newUser._id, firstName: newUser.firstName, lastName: newUser.lastName, email: newUser.email },
      ...tokens
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || !user.password) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const tokens = await generateTokens(user._id.toString(), 'user');

    res.status(200).json({
      message: 'Login successful',
      user: { id: user._id, firstName: user.firstName, lastName: user.lastName, email: user.email },
      ...tokens
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const registerAdmin = async (req: Request, res: Response) => {
  try {
    const { firstName, lastName, email, password, role } = req.body;
    
    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      return res.status(400).json({ message: 'Admin already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newAdmin = await Admin.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      role: role || 'manager'
    });

    const tokens = await generateTokens(newAdmin._id.toString(), 'admin');

    res.status(201).json({
      message: 'Admin registered successfully',
      admin: { id: newAdmin._id, firstName: newAdmin.firstName, lastName: newAdmin.lastName, email: newAdmin.email, role: newAdmin.role },
      ...tokens
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const loginAdmin = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });
    if (!admin || !admin.password) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const tokens = await generateTokens(admin._id.toString(), 'admin');

    res.status(200).json({
      message: 'Login successful',
      admin: { id: admin._id, firstName: admin.firstName, lastName: admin.lastName, email: admin.email, role: admin.role },
      ...tokens
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
