export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  imageSearchKeyword?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  shippingFee: number;
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered';
  paymentMethod: string;
  transactionId: string;
}

export interface Preferences {
  wearType: string;
  weather: string;
  gender: string;
  priceSort: 'lowToHigh' | 'highToLow' | '';
  color: string;
  size: string;
  brand: string;
}
