"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  fetchCart,
  addItemToCart,
  addMultipleItemsToCart,
  clearCart,
} from "@/services";
import { ContainerLayout, CartCard } from "@/components";
import { useDebounced } from "@/utils";
import { useCentralStore } from "@/store";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";
import { Button, Divider, Box, Typography, Paper } from "@mui/material";

// This page uses SSR
export default function CartPage() {
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error";
  }>({ open: false, message: "", severity: "success" });
  const { items, totalQuantity, totalPrice, setCart, updateQty, removeItem } =
    useCentralStore();
  const [loading, setLoading] = useState<boolean>(true);
  const [mutating, setMutating] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const debouncedItems = useDebounced(items);

  useEffect(() => {
    setLoading(true);
    fetchCart()
      .then((data) => {
        setCart(data.items);
        setError("");
      })
      .catch((e) => {
        setError(String(e));
      })
      .finally(() => {
        setLoading(false);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (mutating) {
      addMultipleItemsToCart(
        items.map(({ id, selectedQuantity }) => ({
          productId: id,
          quantity: selectedQuantity || 0,
        })),
      )
        .then(() => {
          setSnackbar({
            open: true,
            message: "Cart updated successfully",
            severity: "success",
          });
          setError("");
        })
        .catch((e) => {
          setError(String(e));
        })
        .finally(() => {
          setMutating(false);
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedItems]);

  const subtotal = totalPrice;
  const totalQty = totalQuantity;

  const onQtyChange = (productId: string, value: number) => {
    if (value < 1) return;
    updateQty(productId, value);
    setMutating(true);
  };

  const onRemove = (productId: string) => {
    addItemToCart(productId, 0)
      .then(() => {
        setSnackbar({
          open: true,
          message: `Item removed from cart`,
          severity: "success",
        });
        removeItem(productId);
      })
      .catch((e) => {
        setError(String(e));
      });
  };

  const handleClearCart = async () => {
    if (items.length === 0) return;
    setMutating(true);
    clearCart()
      .then(() => {
        setCart([]);
        setSnackbar({
          open: true,
          message: "Cart cleared",
          severity: "success",
        });
        setError("");
      })
      .catch((e) => setError(String(e)))
      .finally(() => setMutating(false));
  };

  const handleSnackbarClose = (
    _event?: React.SyntheticEvent | Event,
    reason?: string,
  ) => {
    if (reason === "clickaway") return;
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  return (
    <>
      <ContainerLayout
        title="Shopping Cart"
        loading={loading}
        error={!loading && error ? error : undefined}
      >
        {items.length > 0 && (
          <>
            <Divider sx={{ mb: 2 }} />
            {items.map((product) => (
              <CartCard
                key={product.id}
                product={product}
                onQtyChange={onQtyChange}
                onRemove={onRemove}
              />
            ))}
            <Divider sx={{ my: 2 }} />
            <Box
              sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}
            >
              <Typography variant="subtitle1" fontSize={"0.9rem"}>
                Subtotal:
              </Typography>
              <Typography variant="subtitle1" fontSize={"0.9rem"}>
                ${subtotal.toFixed(2)}
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}
            >
              <Typography variant="subtitle1" fontSize={"0.9rem"}>
                Total Items:
              </Typography>
              <Typography variant="subtitle1" fontSize={"0.9rem"}>
                {totalQty}
              </Typography>
            </Box>
            <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
              <Button
                variant="contained"
                color="secondary"
                onClick={handleClearCart}
                disabled={items.length === 0 || mutating}
                size="small"
                aria-label="Clear Cart"
              >
                Clear Cart
              </Button>
              <Link href="/checkout" prefetch>
                <Button
                  variant="contained"
                  color="primary"
                  disabled={items.length === 0 || mutating}
                  size="small"
                  aria-label="Proceed to Checkout"
                >
                  Proceed to Checkout
                </Button>
              </Link>
            </Box>
          </>
        )}
      </ContainerLayout>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <MuiAlert
          onClose={handleSnackbarClose}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
          elevation={6}
          variant="filled"
        >
          {snackbar.message}
        </MuiAlert>
      </Snackbar>
    </>
  );
}
