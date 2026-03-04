import React from "react";
import Link from "next/link";
import { AddToCartButton } from "../../Molecules/AddToCartButton/AddToCartButton";
import { type ProductCardProps } from "./types";
import { ImageComponent } from "../../Molecules/ImageComponent/ImageComponent";
import MuiCard from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => (
  <MuiCard
    sx={{
      height: "100%",
      width: "100%",
      display: "flex",
      flexDirection: "column",
      borderRadius: 3,
      boxShadow: 3,
      transition: "box-shadow 0.2s",
      ":hover": { boxShadow: 8 },
      overflow: "hidden",
      bgcolor: "background.paper",
    }}
  >
    <Link href={`/product/${product.id}`} prefetch>
      <Box
        sx={{
          width: "100%",
          flex: "0 0 auto",
          bgcolor: "#f3f4f6",
          aspectRatio: "1/1.5",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ImageComponent
          src={product.image}
          alt={product.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            transition: "transform 0.2s",
          }}
        />
      </Box>
      <CardContent
        sx={{
          flex: "1 1 auto",
          p: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          width: "100%",
        }}
      >
        <Typography
          gutterBottom
          variant="h6"
          fontWeight={600}
          color="inherit"
          sx={{
            textDecoration: "none",
            display: "block",
            width: "100%",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            mb: 0.5,
            fontSize: {
              xs: "1rem",
              sm: "1.1rem",
              md: "1.2rem",
              lg: "1.25rem",
            },
          }}
        >
          {product.name}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          mb={1}
          noWrap
          sx={{
            fontSize: {
              xs: "0.85rem",
              sm: "0.95rem",
              md: "1rem",
              lg: "1.05rem",
            },
          }}
        >
          {product.category} · {product.color}
        </Typography>
        <Box sx={{ mb: 1, display: "flex", flexWrap: "wrap" }}>
          {product.discountPercent && product.discountPercent > 0 ? (
            <>
              <Typography
                component="span"
                fontWeight={700}
                color="primary"
                mr={1}
                sx={{
                  fontSize: {
                    xs: "1rem",
                    sm: "1.1rem",
                    md: "1.2rem",
                    lg: "1.25rem",
                  },
                }}
              >
                $
                {(product.price * (1 - product.discountPercent / 100)).toFixed(
                  2,
                )}
              </Typography>
              <Typography
                component="span"
                sx={{
                  textDecoration: "line-through",
                  color: "#9ca3af",
                  fontSize: {
                    xs: "0.8em",
                    sm: "0.9em",
                    md: "1em",
                    lg: "1.05em",
                  },
                  fontWeight: 400,
                  mr: 1,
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
                  fontSize: {
                    xs: "0.7em",
                    sm: "0.8em",
                    md: "0.9em",
                    lg: "1em",
                  },
                  fontWeight: 500,
                }}
              >
                -{product.discountPercent}%
              </Box>
            </>
          ) : (
            <Typography
              component="span"
              fontWeight={700}
              color="primary"
              sx={{
                fontSize: {
                  xs: "1rem",
                  sm: "1.1rem",
                  md: "1.2rem",
                  lg: "1.25rem",
                },
              }}
            >
              ${product.price.toFixed(2)}
            </Typography>
          )}
        </Box>
      </CardContent>
    </Link>
    <Box sx={{ mt: "auto", width: "100%" }}>
      <CardActions sx={{ px: 2, pb: 2, pt: 0, width: "100%" }}>
        <AddToCartButton product={product} />
      </CardActions>
    </Box>
  </MuiCard>
);
