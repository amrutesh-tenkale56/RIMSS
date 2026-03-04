"use client";
import React, { useState } from "react";
import Link from "next/link";
import { ImageComponent } from "@/components";
import { type CartCardProps } from "./types";
import { Button, Box, Typography, Paper } from "@mui/material";

export const CartCard = ({ product, onRemove, onQtyChange }: CartCardProps) => {
  const [productQty, setProductQty] = useState(product.selectedQuantity || 0);

  const onItemQtyChange = (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.MouseEvent<HTMLButtonElement>,
    qty: number,
  ) => {
    e.preventDefault();
    e.stopPropagation();
    if (qty < 1) return;
    setProductQty(qty);
    onQtyChange?.(product.id, qty);
  };

  const originalPrice = product.price * productQty;
  const discountedPrice =
    originalPrice * (1 - (product.discountPercent || 0) / 100);

  return (
    <Paper
      elevation={2}
      sx={{
        mb: 2,
        p: { xs: 1.5, sm: 2 },
        display: "flex",
        alignItems: { xs: "stretch", sm: "center" },
        flexDirection: { xs: "column", sm: "row" },
        gap: { xs: 1.5, sm: 2 },
        borderRadius: 2,
        boxShadow: { xs: 1, sm: 2 },
      }}
    >
      <Link
        href={`/product/${product.id}`}
        style={{
          display: "flex",
          alignItems: "center",
          flex: 1,
        }}
        tabIndex={-1}
        prefetch
      >
        <ImageComponent
          src={product?.image}
          alt={product?.name}
          width={80}
          height={80}
          style={{
            objectFit: "cover",
            borderRadius: 8,
            border: "1px solid #eee",
            minWidth: 64,
            minHeight: 64,
            maxWidth: "100%",
          }}
        />
        <Box
          sx={{
            flex: 1,
            ml: { xs: 0, sm: 2 },
            mt: { xs: 1, sm: 0 },
            display: "flex",
            flexDirection: "column",
            alignItems: { xs: "flex-start", sm: "flex-start" },
            width: "100%",
          }}
        >
          <Typography
            variant="subtitle1"
            fontWeight={600}
            sx={{
              wordBreak: "break-word",
              maxWidth: { xs: "90vw", sm: "none" },
            }}
          >
            {product?.name}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mt: 0.5,
              display: "flex",
              alignItems: "center",
            }}
          >
            Qty:{" "}
            <Box
              component="span"
              sx={{
                ml: 1,
                display: "flex",
                alignItems: "center",
                gap: { xs: 0.5, sm: 1 },
                background: { xs: "#f5f5f5", sm: "transparent" },
                borderRadius: 1,
                px: { xs: 0.5, sm: 0 },
                py: { xs: 0.25, sm: 0 },
              }}
            >
              <Button
                variant="outlined"
                size="small"
                sx={{
                  minWidth: 28,
                  px: 0,
                  mx: 0,
                  height: { xs: 28, sm: 32 },
                }}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  if (productQty > 1) onItemQtyChange(e, productQty - 1);
                }}
                disabled={productQty <= 1}
                aria-label="Decrease quantity"
              >
                -
              </Button>
              <Typography
                component="span"
                sx={{
                  mx: 1,
                  minWidth: 24,
                  display: "inline-block",
                  textAlign: "center",
                  fontSize: "0.8rem",
                }}
              >
                {productQty}
              </Typography>
              <Button
                variant="outlined"
                size="small"
                sx={{
                  minWidth: 28,
                  px: 0,
                  mx: 0,
                  height: { xs: 28, sm: 32 },
                }}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onItemQtyChange(e, productQty + 1);
                }}
                aria-label="Increase quantity"
              >
                +
              </Button>
            </Box>
          </Typography>
        </Box>
      </Link>
      <Box
        sx={{
          minWidth: { xs: 100, sm: "auto" },
          textAlign: { xs: "left", sm: "right" },
          mt: { xs: 1, sm: 0 },
          ml: 1,
          width: { xs: "auto" },
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: { xs: "flex-start", sm: "flex-end" },
          gap: 1,
        }}
      >
        {discountedPrice < originalPrice ? (
          <>
            <Typography variant="subtitle1" color="primary" fontSize={"0.9rem"}>
              ${discountedPrice.toFixed(2)}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                textDecoration: "line-through",
                color: "#888",
                ml: 0,
                fontSize: "0.8rem",
              }}
              component="span"
            >
              ${originalPrice.toFixed(2)}
            </Typography>
          </>
        ) : (
          <Typography variant="subtitle1" fontSize={"0.9rem"}>
            ${originalPrice.toFixed(2)}
          </Typography>
        )}
        <Button
          variant="outlined"
          color="error"
          size="small"
          sx={{
            ml: { xs: "auto", sm: 0 },
            mt: { xs: 0, sm: 0 },
            minWidth: { xs: 100, sm: 80 },
            width: { xs: "auto", sm: "auto" },
          }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onRemove(product.id);
          }}
          aria-label="Remove item from cart"
        >
          Remove
        </Button>
      </Box>
    </Paper>
  );
};
