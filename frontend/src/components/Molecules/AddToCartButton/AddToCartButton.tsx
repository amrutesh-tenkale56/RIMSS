"use client";

import React from "react";
import { useEffect, useState } from "react";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";
import { addItemToCart } from "@/services";
import { useDebounced } from "@/utils";
import type { AddToCartButtonProps } from "./types";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import CircularProgress from "@mui/material/CircularProgress";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import { useCentralStore } from "@/store";

export function AddToCartButton({
  product,
  maxQty = 99,
  className = "",
}: AddToCartButtonProps) {
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error";
  }>({ open: false, message: "", severity: "success" });
  const { setProduct } = useCentralStore();
  const [updatedCart, setUpdatedCart] = useState<boolean>(false);
  const [loading, setLoading] = useState(false);
  const [qty, setQty] = useState(product?.selectedQuantity ?? 0);
  const debouncedQty = useDebounced(qty);

  const productId = product?.id;

  useEffect(() => {
    const initialQty = product?.selectedQuantity ?? 0;
    setQty(initialQty);
    setLoading(false);
  }, [product?.id, product?.selectedQuantity]);

  useEffect(() => {
    if (!updatedCart) return;
    setUpdatedCart(false);
    setLoading(true);
    const originalQty = product?.selectedQuantity ?? 0;
    addItemToCart(productId, debouncedQty)
      .then(() => {
        setLoading(false);
        setSnackbar({
          open: true,
          message: `${product?.name} added to cart`,
          severity: "success",
        });
      })
      .catch((error: Error) => {
        setLoading(false);
        setQty(originalQty); // revert qty on error
        setSnackbar({
          open: true,
          message:
            error?.message || "An error occurred while adding the item to cart",
          severity: "error",
        });
      })
      .finally(() => {
        setLoading(false);
      });
  }, [debouncedQty]);

  const handleSnackbarClose = (
    _event?: React.SyntheticEvent | Event,
    reason?: string,
  ) => {
    if (reason === "clickaway") return;
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  const handleIncrement = () => {
    setQty(qty + 1);
    setUpdatedCart(true);
    setProduct({ ...product, selectedQuantity: qty + 1 });
  };

  const handleDecrement = () => {
    if (qty > 0) {
      setQty(qty - 1);
      setUpdatedCart(true);
      setProduct({ ...product, selectedQuantity: qty - 1 });
    }
  };

  return (
    <>
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        width="100%"
      >
        {qty === 0 ? (
          <Button
            variant="contained"
            color="primary"
            fullWidth
            className={className}
            onClick={handleIncrement}
            disabled={loading || qty >= maxQty}
            aria-busy={loading || qty >= maxQty}
            aria-label={`Add ${product?.name} to cart`}
            startIcon={<ShoppingCartIcon fontSize="small" />}
            sx={{
              height: 46,
              fontWeight: 600,
              fontSize: 16,
              borderRadius: 2,
              boxShadow: "0 2px 8px rgba(99,102,241,0.08)",
              mt: 0,
              textTransform: "none",
              background: "linear-gradient(90deg, #6366f1 0%, #3b82f6 100%)",
              color: "#fff",
              overflow: "hidden",
              "&:hover": {
                background: "linear-gradient(90deg, #4f46e5 0%, #2563eb 100%)",
              },
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
            aria-disabled={loading || qty >= maxQty}
          >
            {loading ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              <Typography
                component="span"
                sx={{
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  fontWeight: 600,
                }}
              >
                Add to cart
              </Typography>
            )}
            <span />
          </Button>
        ) : (
          <Paper
            elevation={1}
            className={className}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              p: 0.5,
              borderRadius: 2,
              width: "100%",
              height: 46,
              background: "#f9fafb",
              boxShadow: "0 1px 4px rgba(0,0,0,0.03)",
              justifyContent: "space-between",
            }}
            role="group"
            aria-label={`Quantity controls for ${product?.name}`}
          >
            <IconButton
              onClick={handleDecrement}
              aria-label={`Decrease quantity of ${product?.name}`}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft" || e.key === "-") handleDecrement();
              }}
              disabled={loading}
              size="small"
              sx={{
                borderRadius: 1.5,
                background: "#fff",
                border: "1px solid #e5e7eb",
                color: "#6366f1",
                "&:hover": { background: "#f3f4f6" },
                width: 36,
                height: 36,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <RemoveIcon fontSize="small" />
            </IconButton>
            <Box
              aria-live="polite"
              sx={{
                minWidth: 28,
                textAlign: "center",
                fontWeight: 600,
                fontSize: 16,
                color: "#1e293b",
                px: 1.5,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                height: "100%",
              }}
            >
              {loading ? (
                <CircularProgress size={18} color="inherit" />
              ) : (
                <Typography component="span">{qty}</Typography>
              )}
              <span />
            </Box>
            <IconButton
              onClick={handleIncrement}
              aria-label={`Increase quantity of ${product?.name}`}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "+") handleIncrement();
              }}
              disabled={qty >= maxQty || loading}
              aria-disabled={qty >= maxQty}
              size="small"
              sx={{
                borderRadius: 1.5,
                background: qty >= maxQty ? "#f3f4f6" : "#fff",
                border: "1px solid #e5e7eb",
                color: qty >= maxQty ? "#9ca3af" : "#6366f1",
                "&:hover": { background: "#f3f4f6" },
                width: 36,
                height: 36,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <AddIcon fontSize="small" />
            </IconButton>
          </Paper>
        )}
      </Box>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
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
