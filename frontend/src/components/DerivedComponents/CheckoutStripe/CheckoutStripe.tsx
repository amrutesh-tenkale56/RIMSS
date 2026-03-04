"use client";
import React, { useEffect, useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { createPaymentIntentService, createOrderService } from "@/services";
import { useCentralStore } from "@/store";
import {
  PaymentStatus,
  type CheckoutInnerProps,
  CheckoutStripeProps,
} from "./types";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY as string,
);

function CheckoutInner({ disabled }: CheckoutInnerProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [status, setStatus] = useState<PaymentStatus>(PaymentStatus.Idle);
  const [message, setMessage] = useState<string>("");

  const onHandlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    setStatus(PaymentStatus.Processing);
    createOrderService()
      .then(({ orderId }) => {
        stripe
          .confirmPayment({
            elements,
            confirmParams: {
              return_url: `${window.location.origin}/checkout/success?orderId=${orderId}`,
              receipt_email: "customer@example.com",
            },
          })
          .then(async (result) => {
            if (result.error) {
              setStatus(PaymentStatus.Error);
              setMessage(result.error.message || "Payment failed.");
            } else {
              setStatus(PaymentStatus.Success);
              setMessage("Payment succeeded!");
            }
          })
          .catch((err) => {
            setStatus(PaymentStatus.Error);
            setMessage(err?.message || "Payment failed.");
          });
      })
      .catch((err) => {
        setStatus(PaymentStatus.Error);
        setMessage(err?.message || "Order creation failed.");
        return;
      });
  };

  const getAlertType = (paymentStatus: PaymentStatus) => {
    switch (paymentStatus) {
      case PaymentStatus.Success:
        return "success";
      case PaymentStatus.Error:
        return "error";
      default:
        return "info";
    }
  };

  return (
    <form onSubmit={onHandlePayment}>
      <PaymentElement />
      <Box
        mt={2}
        display="flex"
        alignItems="center"
        gap={2}
        flexDirection={"column"}
      >
        {message && (
          <Alert severity={getAlertType(status)} sx={{ p: 1, width: "100%" }}>
            <Typography variant="body2">{message}</Typography>
          </Alert>
        )}
        <Button
          type="submit"
          variant="contained"
          color="primary"
          size="medium"
          fullWidth
          sx={{
            fontWeight: "bold",
            mt: 1,
          }}
          disabled={disabled || !stripe || status === PaymentStatus.Processing}
          startIcon={
            status === PaymentStatus.Processing ? (
              <CircularProgress size={18} color="inherit" />
            ) : null
          }
          aria-label="Pay Now"
        >
          {status === PaymentStatus.Processing ? "Processing…" : "Pay Now"}
        </Button>
      </Box>
    </form>
  );
}

export const CheckoutStripe = ({ disabled }: CheckoutStripeProps) => {
  const [clientSecret, setClientSecret] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    createPaymentIntentService()
      .then(({ clientSecret }) => {
        if (clientSecret) {
          setClientSecret(clientSecret);
        } else {
          setError("No client secret returned");
        }
      })
      .catch((err) => {
        setError(err?.message || "Network error");
        if (err?.status === 401) {
          window.location.href = "/home";
        }
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  if (error)
    return (
      <Box mt={4}>
        <Alert severity="error">
          {typeof error === "string" ? error : JSON.stringify(error)}
        </Alert>
      </Box>
    );
  if (!clientSecret)
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );

  return (
    <Elements stripe={stripePromise} options={{ clientSecret }}>
      <CheckoutInner clientSecret={clientSecret} disabled={disabled} />
    </Elements>
  );
};
