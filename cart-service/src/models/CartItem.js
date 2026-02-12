import mongoose from 'mongoose';

const cartItemSchema = new mongoose.Schema({
  productId: { type: String, required: true },
  quantity: { type: Number, required: true, default: 1 }
});

export const CartItem = mongoose.model('CartItem', cartItemSchema);

