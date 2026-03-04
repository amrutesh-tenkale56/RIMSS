import { createOrderApi, createPaymentIntentApi, placeOrderApi } from "@/api";
import { type Product } from "@/lib";

export const createPaymentIntentService = () => {
  return createPaymentIntentApi();
};

export const placeOrderService = (orderId: string, paymentStatus: string) => {
  return placeOrderApi(orderId, paymentStatus);
};

export const createOrderService = () => {
  return createOrderApi();
};
