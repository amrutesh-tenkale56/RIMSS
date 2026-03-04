"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { type Product } from "@/lib";
import { useCentralStore } from "@/store";
import { fetchProductById } from "@/services";
import { AddToCartButton, ImageComponent, ContainerLayout } from "@/components";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { Button, Dialog } from "@mui/material";

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;
  const product = useCentralStore(
    (state: { product: Product | null }) => state.product,
  );
  const setProduct = useCentralStore(
    (state: { setProduct: (product: Product | null) => void }) =>
      state.setProduct,
  );
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetchProductById(id as string)
      .then((response) => {
        setProduct(response);
      })
      .finally(() => setLoading(false));
  }, [id, setProduct]);

  const handleOnClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    router.push("/cart");
  };

  const handleImageClick = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <ContainerLayout
      title="Product Details"
      loading={loading}
      error={!loading && !product ? "Product not found" : ""}
    >
      {!loading && product && (
        <Box
          display="flex"
          justifyContent="flex-start"
          alignItems="flex-start"
          minHeight="60vh"
          width="auto"
        >
          <Card
            sx={{
              width: "100%",
              maxWidth: "100vw",
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: 3,
              p: 2,
              borderRadius: 2,
              boxShadow: 3,
            }}
          >
            <Box
              sx={{
                width: { xs: "100%", sm: "30%" },
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "flex-start",
                cursor: "pointer",
                aspectRatio: "auto",
                position: "relative",
              }}
              onClick={handleImageClick}
              title="Click to enlarge"
            >
              <ImageComponent
                src={product?.image}
                alt={product.name}
                style={{
                  maxWidth: "100%",
                  width: "auto",
                  height: "auto",
                  objectFit: "contain",
                  display: "block",
                  margin: "0 auto",
                }}
              />
            </Box>
            <CardContent sx={{ width: { xs: "100%", sm: "70%" } }}>
              <Typography variant="h5" fontWeight={600} mb={1}>
                {product.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={2}>
                {product.category} · {product.color}
              </Typography>
              <Typography variant="h6" color="primary" mb={1}>
                $
                {(
                  product.price *
                  (1 - (product.discountPercent || 0) / 100)
                ).toFixed(2)}
                {(product?.discountPercent || 0) > 0 && (
                  <>
                    <Typography
                      component="span"
                      sx={{
                        textDecoration: "line-through",
                        color: "#888",
                        ml: 1,
                        fontSize: "0.9rem",
                        fontWeight: "normal",
                      }}
                    >
                      ${product.price.toFixed(2)}
                    </Typography>
                    <Box
                      component="span"
                      sx={{
                        bgcolor: "#ecfeff",
                        color: "#155e75",
                        borderRadius: 1,
                        px: 1,
                        ml: 1,
                        fontSize: "0.8rem",
                        fontWeight: 500,
                      }}
                    >
                      -{product.discountPercent}%
                    </Box>
                  </>
                )}
              </Typography>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                mt={2}
                alignItems="stretch"
                sx={{
                  width: "100%",
                  "& .action-btn-atc, & .MuiButton-root": {
                    flex: 1,
                    minWidth: { xs: "100%", sm: "50%" },
                    whiteSpace: "nowrap",
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                  },
                }}
              >
                <AddToCartButton product={product} className="action-btn-atc" />
                <Button
                  variant="outlined"
                  color="primary"
                  onClick={handleOnClick}
                  onKeyDown={(e) => e.key === "Enter"}
                  sx={{
                    bgcolor: "#0f766e54",
                    flex: 1,
                    whiteSpace: "nowrap",
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                  }}
                  aria-label="Move to Cart"
                >
                  Move to Cart
                </Button>
              </Stack>
            </CardContent>
          </Card>
          <Dialog open={open} onClose={handleClose} maxWidth="md">
            <Box
              sx={{
                p: 2,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                bgcolor: "#fff",
              }}
            >
              <ImageComponent
                src={product.image}
                alt={product.name}
                style={{
                  maxWidth: "60vw",
                  maxHeight: "80vh",
                  height: "auto",
                  width: "auto",
                  objectFit: "contain",
                  overflow: "auto",
                }}
              />
            </Box>
          </Dialog>
        </Box>
      )}
    </ContainerLayout>
  );
}
