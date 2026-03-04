export interface Product {
  id: string;
  name: string;
  category: string;
  color: string;
  price: number;
  discountPercent?: number; // 0..100
  image: string;
  selectedQuantity?: number; // optional, quantity selected in cart
}

export interface Cart {
  items: Product[];
  totalQuantity: number;
  totalPrice: number;
}

export type { Cart as CartResponse };

export interface AddItemResponse {
  item: { productId: string; quantity: number };
  totals: { total: number };
}

export interface AddMultipleItemsRequest {
  productId: string;
  quantity: number;
}

export interface AddMultipleItemsResponse {
  items: { productId: string; quantity: number }[];
  totals: { total: number };
}

export interface ClearCartResponse {
  success: boolean;
}

export interface ProductListResponse {
  products: Product[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface PaymentIntentResponse {
  clientSecret: string;
}

export interface OrderResponse {
  message: string;
  orderId: string;
  paymentStatus: string;
}
