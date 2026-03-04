"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

const allowedRoutes = [
  "/home",
  "/products",
  "/cart",
  "/checkout",
  "/checkout/success",
];

export default function NotFound() {
  const router = useRouter();

  useEffect(() => {
    const currentPath = window.location.pathname;
    if (!allowedRoutes.includes(currentPath)) {
      router.replace("/home");
    }
  }, [router]);

  return (
    <Box>
      <Box>
        <Typography variant="h4" gutterBottom>
          404 - Page Not Found
        </Typography>
        <Typography variant="body1">
          The page you are looking for does not exist.
        </Typography>
      </Box>
    </Box>
  );
}
