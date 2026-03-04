"use client";

import React, { useEffect, useState } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import { useCentralStore } from "@/store";
import { placeOrderService } from "@/services";
import CircularProgress from "@mui/material/CircularProgress";

export default function SuccessPage() {
  const { clearCart } = useCentralStore();
  const isWindowLoaded = typeof window !== "undefined";
  const searchParams = new URLSearchParams(
    isWindowLoaded ? window?.location?.search : "",
  );
  const orderId = searchParams.get("orderId") || "";
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = "Checkout Successful - RIMSS";
  }, []);

  window.onload = () => {
    console.log("Handling checkout success...");
    if (orderId) {
      placeOrderService(orderId, "paid")
        .then(() => {
          clearCart();
          setLoading(false);
        })
        .catch((error) => {
          setLoading(false);
          if (error.status === 405) {
            window.location.href = "/home";
          } else {
            setError(
              "An error occurred while placing your order. Please try again.",
            );
          }
        });
    } else if (!orderId) {
      window.location.href = "/home";
    }
  };

  if (loading) {
    return (
      <Box display="flex" flexDirection="column" alignItems="center" py={4}>
        <CircularProgress />
        <Typography variant="body2" mt={2}>
          Loading...
        </Typography>
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="60vh"
      >
        <Card
          variant="outlined"
          sx={{ minWidth: 420, mx: "auto", mt: 4, textAlign: "center" }}
        >
          {error ? (
            <CardContent>
              <Typography variant="h6" color="error" gutterBottom>
                {error}
              </Typography>
            </CardContent>
          ) : (
            <CardContent>
              <CheckCircleOutlineIcon
                color="success"
                sx={{ fontSize: 48, mb: 1 }}
              />
              <Typography variant="h5" component="h2" gutterBottom>
                Payment successful
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Thank you! Your order with id #{orderId} has been placed.
              </Typography>
            </CardContent>
          )}
        </Card>
      </Box>
    </Container>
  );
}
