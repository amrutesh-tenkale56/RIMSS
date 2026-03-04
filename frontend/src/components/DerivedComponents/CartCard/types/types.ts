import { Product } from "@/lib";

export type CartCardProps = {
  product: Product;
  onRemove: (id: string) => void;
  onQtyChange?: (id: string, qty: number) => void;
};
