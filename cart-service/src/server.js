import express from 'express';
import mongoose from 'mongoose';
import morgan from 'morgan';
import cors from 'cors';
import dotenv from 'dotenv';
import { CartItem } from './models/CartItem.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5002;
const MONGO_URI = process.env.DB_CONNECTION_SECRET;
const CART_LIMIT = 10;

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'cart-service' });
});

app.get('/api/cart', async (req, res) => {
  try {
    const items = await CartItem.find({});
    res.json(items);
  } catch (err) {
    console.error('Error fetching cart items', err);
    res.status(500).json({ message: 'Failed to fetch cart items' });
  }
});

app.post('/api/cart', async (req, res) => {
  try {
    const { productId } = req.body;
    if (!productId) {
      return res.status(400).json({ message: 'productId is required' });
    }

    const items = await CartItem.find({});
    const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
    if (totalQuantity + 1 > CART_LIMIT) {
      return res.status(400).json({ message: `Cart limit of ${CART_LIMIT} items exceeded` });
    }

    let item = await CartItem.findOne({ productId });
    if (item) {
      item.quantity += 1;
      await item.save();
    } else {
      item = await CartItem.create({ productId, quantity: 1 });
    }

    const updatedItems = await CartItem.find({});
    res.status(201).json(updatedItems);
  } catch (err) {
    console.error('Error adding to cart', err);
    res.status(500).json({ message: 'Failed to add to cart' });
  }
});

app.delete('/api/cart/:productId', async (req, res) => {
  try {
    const { productId } = req.params;
    await CartItem.deleteOne({ productId });
    const updatedItems = await CartItem.find({});
    res.json(updatedItems);
  } catch (err) {
    console.error('Error removing from cart', err);
    res.status(500).json({ message: 'Failed to remove from cart' });
  }
});

const start = async () => {
  try {
    if (!MONGO_URI) {
      throw new Error('DB_CONNECTION_SECRET not set');
    }
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB (cart-service)');
    app.listen(PORT, () => {
      console.log(`Cart service listening on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start cart-service', err);
    process.exit(1);
  }
};

start();

