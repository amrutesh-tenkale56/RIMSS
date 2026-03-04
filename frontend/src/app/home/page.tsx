"use client";

import React, { useEffect, useState } from "react";
import { plugins } from "@/plugins";
import { fetchProductList } from "@/services";
import { ProductsGridLayout, ContainerLayout } from "@/components";
import { useCentralStore } from "@/store";

export default function Home() {
  const { products, setProducts } = useCentralStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    fetchProductList(1, 4)
      .then((res) => setProducts(res.products))
      .catch((err) => {
        if (err.name !== "AbortError") console.error(err);
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, [setProducts]);

  return (
    <ContainerLayout
      offers={
        <>
          {plugins
            .filter((p) => p.enabled)
            .map((p) => (
              <p.component key={p.name} />
            ))}
        </>
      }
      title="Featured"
      loading={loading && products.length === 0}
      error={
        !loading && products.length === 0 ? "No products found." : undefined
      }
    >
      <ProductsGridLayout products={products} />
    </ContainerLayout>
  );
}
