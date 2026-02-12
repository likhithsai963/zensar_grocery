import express from 'express';
import mongoose from 'mongoose';
import morgan from 'morgan';
import cors from 'cors';
import dotenv from 'dotenv';
import { Product } from './models/Product.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;
const MONGO_URI = process.env.DB_CONNECTION_SECRET;

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'product-service' });
});

app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (err) {
    console.error('Error fetching products', err);
    res.status(500).json({ message: 'Failed to fetch products' });
  }
});

const seedProducts = async () => {
  const count = await Product.countDocuments();
  if (count > 0) return;

  await Product.insertMany([
    {
      name: 'Apple',
      price: 120,
      category: 'Fruits',
      imageUrl: 'https://via.placeholder.com/150?text=Apple'
    },
    {
      name: 'Banana',
      price: 60,
      category: 'Fruits',
      imageUrl: 'https://via.placeholder.com/150?text=Banana'
    },
    {
      name: 'Milk',
      price: 80,
      category: 'Dairy',
      imageUrl: 'https://via.placeholder.com/150?text=Milk'
    },
    {
      name: 'Bread',
      price: 40,
      category: 'Bakery',
      imageUrl: 'https://via.placeholder.com/150?text=Bread'
    }
  ]);
  console.log('Seeded default products');
};

const start = async () => {
  try {
    if (!MONGO_URI) {
      throw new Error('DB_CONNECTION_SECRET not set');
    }
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB (product-service)');
    await seedProducts();
    app.listen(PORT, () => {
      console.log(`Product service listening on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start product-service', err);
    process.exit(1);
  }
};

start();

