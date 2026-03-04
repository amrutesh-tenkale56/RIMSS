import { Product } from "@/lib";

export interface AddToCartButtonProps {
  product: Product;
  maxQty?: number;
  className?: string;
}
