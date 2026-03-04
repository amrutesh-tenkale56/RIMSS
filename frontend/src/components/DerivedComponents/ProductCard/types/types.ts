export interface ProductCardProps {
  product: {
    id: string;
    image: string;
    name: string;
    category: string;
    color: string;
    price: number;
    discountPercent?: number;
  };
}
