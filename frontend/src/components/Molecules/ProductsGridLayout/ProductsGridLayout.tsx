import React from "react";
import dynamic from "next/dynamic";
import Grid from "@mui/material/Grid";
import { type Product } from "@/lib";
import { type ProductsGridLayoutProps } from "./types";

const ProductCard = dynamic(
  () =>
    import("../../DerivedComponents/ProductCard/ProductCard").then(
      ({ ProductCard }) => ProductCard,
    ),
  {
    ssr: false,
  },
);

export const ProductsGridLayout: React.FC<ProductsGridLayoutProps> = ({
  products,
}) => {
  return (
    <Grid
      container
      spacing={{ xs: 2, sm: 3, md: 4 }}
      columns={12}
      sx={{
        rowGap: { xs: 2, sm: 3, md: 4 },
        columnGap: { xs: 2, sm: 3, md: 4 },
        alignItems: "stretch",
      }}
    >
      {products?.map((item: Product) => (
        <Grid
          size={{ xs: 6, sm: 4, md: 3 }}
          key={item.id}
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "stretch",
            minHeight: 340,
            transition: "transform 0.15s, box-shadow 0.15s",
            "&:hover": {
              transform: "translateY(-4px) scale(1.02)",
              boxShadow: 4,
              zIndex: 1,
            },
          }}
        >
          <ProductCard product={item} />
        </Grid>
      ))}
    </Grid>
  );
};
