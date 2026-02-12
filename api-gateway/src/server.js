import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import dotenv from 'dotenv';
import { createProxyMiddleware } from 'http-proxy-middleware';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(morgan('dev'));
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'DELETE', 'PUT', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use((req, res, next) => {
  console.log('request logging:', req.method, req.url);
  next();
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'api-gateway' });
});

app.use(
  createProxyMiddleware({
    target: process.env.PRODUCT_SERVICE_URL || 'http://localhost:5001',
    pathFilter: '/api/products',
    changeOrigin: true,
  })
);

app.use(
  createProxyMiddleware({
    target: process.env.CART_SERVICE_URL || 'http://localhost:5002',
    pathFilter: '/api/cart',
    changeOrigin: true,
  })
);

app.listen(PORT, () => {
  console.log(`API Gateway listening on port ${PORT}`);
});

