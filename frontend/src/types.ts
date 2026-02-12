export interface Product {
  _id: string;
  name: string;
  price: number;
  category: string;
  imageUrl: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

