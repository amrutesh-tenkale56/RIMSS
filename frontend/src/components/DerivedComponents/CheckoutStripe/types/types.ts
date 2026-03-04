import { OffersTheme } from "./enums";

export type OffersProps = { theme?: OffersTheme };

export interface CheckoutInnerProps {
  clientSecret?: string;
  disabled?: boolean;
}

export interface CheckoutStripeProps {
  disabled?: boolean;
}
