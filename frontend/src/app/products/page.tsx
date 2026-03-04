"use client";

import dynamic from "next/dynamic";
import React, { useState, useRef, useCallback, useMemo } from "react";
import { fetchProductList } from "@/services";
import { categories, colors } from "./types";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import { type Product } from "@/lib";
import { ContainerLayout } from "@/components";

// Dynamically import heavy components
const ProductsGridLayout = dynamic(
  () => import("@/components").then((mod) => mod.ProductsGridLayout),
  { ssr: false },
);
const Accordion = dynamic(
  () => import("@/components").then((mod) => mod.Accordion),
  { ssr: false },
);

const PAGE_SIZE = 4;

export default function SearchPage() {
  // State variables for filters and products
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("All");
  const [color, setColor] = useState("All");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [discounted, setDiscounted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<Product[]>([]);
  const [appliedFilters, setAppliedFilters] = useState<{
    [key: string]: string | boolean;
  }>({});
  const [params, setParams] = useState("");
  const [accordionState, setAccordionState] = useState<boolean>(false);
  const loaderRef = useRef<HTMLDivElement>(null);
  const observer = useRef<IntersectionObserver | null>(null);
  const hasMoreRef = useRef(true);
  const pageRef = useRef(1);

  // Memoize filter options
  const categoryOptions = useMemo(() => categories, []);
  const colorOptions = useMemo(() => colors, []);

  // Debounce filter changes
  const debounce = (func: (...args: any[]) => void, delay: number) => {
    let timer: NodeJS.Timeout;
    return (...args: any[]) => {
      clearTimeout(timer);
      timer = setTimeout(() => func(...args), delay);
    };
  };

  // Build params string and appliedFilters object
  React.useEffect(() => {
    const filters: { [key: string]: string | boolean } = {};
    let paramArr: string[] = [];
    if (q) {
      filters.q = q;
      paramArr.push(`q=${encodeURIComponent(q)}`);
    }
    if (category && category !== "All") {
      filters.category = category;
      paramArr.push(`category=${encodeURIComponent(category)}`);
    }
    if (color && color !== "All") {
      filters.color = color;
      paramArr.push(`color=${encodeURIComponent(color)}`);
    }
    if (minPrice) {
      filters.minPrice = minPrice;
      paramArr.push(`minPrice=${encodeURIComponent(minPrice)}`);
    }
    if (maxPrice) {
      filters.maxPrice = maxPrice;
      paramArr.push(`maxPrice=${encodeURIComponent(maxPrice)}`);
    }
    if (discounted) {
      filters.discounted = true;
      paramArr.push(`discounted=true`);
    }
    setAppliedFilters(filters);
    setParams(paramArr.join("&"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, category, color, minPrice, maxPrice, discounted]);

  // Fetch products
  const loadProducts = useCallback(
    async (page = 1) => {
      setLoading(true);
      try {
        const queryParams = [
          q ? `q=${encodeURIComponent(q)}` : "",
          category && category !== "All"
            ? `category=${encodeURIComponent(category)}`
            : "",
          color && color !== "All" ? `color=${encodeURIComponent(color)}` : "",
          minPrice ? `minPrice=${encodeURIComponent(minPrice)}` : "",
          maxPrice ? `maxPrice=${encodeURIComponent(maxPrice)}` : "",
          discounted ? `discounted=true` : "",
        ]
          .filter(Boolean)
          .join("&");

        const response = await fetchProductList(page, PAGE_SIZE, queryParams);
        if (page === 1) {
          setItems(response.products);
        } else {
          setItems((prev) => [...prev, ...response.products]);
        }
        hasMoreRef.current = response.products.length === PAGE_SIZE;
      } catch (err) {
        hasMoreRef.current = false;
      } finally {
        setLoading(false);
      }
    },
    [q, category, color, minPrice, maxPrice, discounted],
  );

  // Debounced filter handler
  const debouncedLoadProducts = useMemo(
    () => debounce(loadProducts, 300),
    [loadProducts],
  );

  // Handle filter click
  const handleFilterClick = () => {
    pageRef.current = 1;
    debouncedLoadProducts(1);
  };

  // Infinite scroll observer
  React.useEffect(() => {
    if (loading) return;
    if (!loaderRef.current) return;
    if (observer.current) observer.current.disconnect();

    observer.current = new window.IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasMoreRef.current && !loading) {
        pageRef.current += 1;
        loadProducts(pageRef.current);
      }
    });

    observer.current.observe(loaderRef.current);

    return () => observer.current?.disconnect();
  }, [loading, loadProducts]);

  // Clear all filters
  const handleClearFilters = () => {
    setQ("");
    setCategory("All");
    setColor("All");
    setMinPrice("");
    setMaxPrice("");
    setDiscounted(false);
    pageRef.current = 1;
    loadProducts(1);
  };

  // Remove individual filter
  const handleRemoveFilter = (key: string) => {
    switch (key) {
      case "q":
        setQ("");
        break;
      case "category":
        setCategory("All");
        break;
      case "color":
        setColor("All");
        break;
      case "minPrice":
        setMinPrice("");
        break;
      case "maxPrice":
        setMaxPrice("");
        break;
      case "discounted":
        setDiscounted(false);
        break;
      default:
        break;
    }
    pageRef.current = 1;
    debouncedLoadProducts(1);
  };

  // Initial load
  React.useEffect(() => {
    debouncedLoadProducts(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ContainerLayout
      title="Products"
      loading={loading && items.length === 0}
      error={!loading && items.length === 0 ? "No products found." : undefined}
    >
      <Accordion
        header={<Typography variant="body1">Filters</Typography>}
        panel={
          <Stack alignItems="center" flexWrap="wrap" gap={1}>
            <TextField
              label="Search"
              variant="outlined"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              size="small"
              inputProps={{ "aria-label": "Search products" }}
            />
            <FormControl size="small" sx={{ minWidth: 120, ml: 0 }}>
              <InputLabel>Category</InputLabel>
              <Select
                value={category}
                label="Category"
                onChange={(e) => setCategory(e.target.value)}
              >
                {categoryOptions.map((value) => (
                  <MenuItem key={value} value={value}>
                    {value}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel>Color</InputLabel>
              <Select
                value={color}
                label="Color"
                onChange={(e) => setColor(e.target.value)}
              >
                {colorOptions.map((value) => (
                  <MenuItem key={value} value={value}>
                    {value}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              label="Min $"
              variant="outlined"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              size="small"
              type="number"
              slotProps={{ input: { "aria-label": "Minimum price" } }}
            />
            <TextField
              label="Max $"
              variant="outlined"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              size="small"
              type="number"
              slotProps={{ input: { "aria-label": "Maximum price" } }}
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={discounted}
                  onChange={(e) => setDiscounted(e.target.checked)}
                  slotProps={{
                    input: { "aria-label": "Discounted products only" },
                  }}
                />
              }
              label="Discounted"
            />
            <Button
              variant="contained"
              color="primary"
              onClick={handleFilterClick}
              disabled={loading || params === ""}
              aria-label="Apply Filters"
            >
              Filter
            </Button>
            <Button
              variant="outlined"
              color="secondary"
              onClick={handleClearFilters}
              disabled={loading}
              aria-label="Clear All Filters"
            >
              Clear All
            </Button>
          </Stack>
        }
        accordionState={accordionState}
        onToggle={() => setAccordionState(!accordionState)}
      />
      {/* Applied filter summary chips */}
      <Stack direction="row" spacing={1} mb={2} flexWrap="wrap">
        {Object.entries(appliedFilters).map(([key, value]) => (
          <Chip
            key={key}
            label={
              key === "q"
                ? `Search: ${value}`
                : key === "discounted"
                  ? "Discounted"
                  : `${key.charAt(0).toUpperCase() + key.slice(1)}: ${value}`
            }
            onDelete={() => handleRemoveFilter(key)}
            color="primary"
            size="small"
            sx={{ mb: 1 }}
          />
        ))}
      </Stack>
      <Divider sx={{ mb: 2 }} />
      <ProductsGridLayout products={items} />
      <div ref={loaderRef} />
    </ContainerLayout>
  );
}
