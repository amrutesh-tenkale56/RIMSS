import { OffersPlugin } from "@/components";
import { type Plugin } from "./types";

// Simple plugin registry (could be config/flag driven in real app)
export const plugins: Plugin[] = [
  { name: "Offers", component: OffersPlugin, enabled: true },
];
