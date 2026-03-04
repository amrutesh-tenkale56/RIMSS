import { type Product } from "@/lib";
import { type ShippingAddressDataType } from "../../components/DerivedComponents/ShippingAddressForm/ShippingAddressForm";

export interface CartState {
  items: Product[];
  totalQuantity: number;
  totalPrice: number;
  setCart: (items: Product[]) => void;
  updateQty: (id: string, qty: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

export interface ProductListState {
  products: Product[];
  setProducts: (products: Product[]) => void;
}

export interface ProductSearchState {
  q: string;
  category: string;
  color: string;
  minPrice: string;
  maxPrice: string;
  discounted: boolean;
  items: Product[];
  loading: boolean;
  setQ: (q: string) => void;
  setCategory: (category: string) => void;
  setColor: (color: string) => void;
  setMinPrice: (minPrice: string) => void;
  setMaxPrice: (maxPrice: string) => void;
  setDiscounted: (discounted: boolean) => void;
  setItems: (items: Product[]) => void;
  setLoading: (loading: boolean) => void;
}

export interface ProductState {
  product: Product | null;
  setProduct: (product: Product | null) => void;
}

export interface ShippingAddressFormState {
  form: ShippingAddressDataType;
  isFormComplete: () => boolean;
  setForm: (form: ShippingAddressDataType) => void;
  resetForm: () => void;
}

export interface CheckoutState {
  orderId: string | null;
  setOrderId: (orderId: string | null) => void;
}
