import { type OffersProps } from "@/components";

export interface Plugin {
  name: string;
  component: React.FC<OffersProps>;
  enabled: boolean;
}
