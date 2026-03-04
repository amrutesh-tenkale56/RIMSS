import axios from "axios";
import { API_URL, userId } from "../types/constants";
import type { PaymentIntentResponse, OrderResponse } from "@/lib";

export const createPaymentIntentApi =
  async (): Promise<PaymentIntentResponse> => {
    const { data } = await axios.post<PaymentIntentResponse>(
      `${API_URL}/api/payments/create-intent`,
      { userId },
    );
    return data;
  };

export const placeOrderApi = async (
  orderId: string,
  paymentStatus: string,
): Promise<OrderResponse> => {
  const { data } = await axios.post<OrderResponse>(
    `${API_URL}/api/orders/update-payment-status`,
    { userId, orderId, paymentStatus },
  );
  return data;
};

export const createOrderApi = async (): Promise<OrderResponse> => {
  const { data } = await axios.post<OrderResponse>(
    `${API_URL}/api/orders/create`,
    { userId },
  );
  return data;
};
