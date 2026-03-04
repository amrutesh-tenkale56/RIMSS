// @ts-ignore
import "./styles.css";
import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

export const metadata: Metadata = {
  title: "YCompany – RIMSS",
  description: "Retail Inventory Management Software System – Application",
  keywords: ["inventory", "retail", "management", "software", "RIMSS"],
  openGraph: {
    title: "YCompany – RIMSS",
    description: "Retail Inventory Management Software System – Application",
    url: "https://ycompany.com",
    siteName: "YCompany",
    type: "website",
    images: [{ url: "https://example.com/image.jpg" }],
  },
  robots: "index, follow",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main-content"
          className="skip-link"
          style={{
            position: "absolute",
            left: "-999px",
            top: "auto",
            width: "1px",
            height: "1px",
            overflow: "hidden",
            zIndex: 1000,
            background: "#fff",
            color: "#000",
          }}
        >
          Skip to main content
        </a>
        <header>
          <Box sx={{ width: "100%", position: "relative", left: 0, right: 0 }}>
            <AppBar
              position="sticky"
              color="default"
              elevation={0}
              sx={{
                width: "auto",
                left: 0,
                right: 0,
                px: { xs: 0, sm: 2, md: 4 },
              }}
            >
              <Toolbar
                component="nav"
                aria-label="Main navigation"
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  alignItems: { xs: "flex-start", sm: "center" },
                  gap: { xs: 1, sm: 2 },
                  width: "100%",
                }}
              >
                <Typography
                  variant="h1"
                  color="primary"
                  sx={{
                    flexGrow: 1,
                    fontWeight: 600,
                    mb: { xs: 1, sm: 0 },
                    fontSize: "1.5rem",
                  }}
                >
                  <Link href="/home" aria-label="Go to home page" prefetch>
                    YCompany
                  </Link>
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    gap: { xs: 0, sm: 2 },
                    width: "100%",
                    justifyContent: { xs: "flex-start", sm: "flex-end" },
                  }}
                >
                  <Button
                    color="inherit"
                    component={Link}
                    href="/home"
                    aria-label="Home page"
                  >
                    Home
                  </Button>
                  <Button
                    color="inherit"
                    component={Link}
                    href="/products"
                    aria-label="Products page"
                  >
                    Products
                  </Button>
                  <Button
                    color="inherit"
                    component={Link}
                    href="/cart"
                    sx={{
                      fontWeight: 600,
                      display: "flex",
                      alignItems: "flex-end",
                      gap: 0.5,
                      marginLeft: "auto",
                    }}
                    startIcon={<ShoppingCartIcon sx={{ marginRight: 0.5 }} />}
                    aria-label="Cart page"
                  >
                    Cart
                  </Button>
                </Box>
              </Toolbar>
            </AppBar>
          </Box>
        </header>
        <main id="main-content">
          <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
            {children}
          </Container>
        </main>
        <footer>
          <Box
            component="footer"
            sx={{
              py: 2,
              px: 0,
              bgcolor: "background.paper",
              borderTop: 1,
              borderColor: "divider",
              position: "fixed",
              bottom: 0,
              width: "100%",
              zIndex: 10,
            }}
          >
            <Container maxWidth="lg">
              <Typography variant="body2" color="text.secondary" align="left">
                © {new Date().getFullYear()} YCompany
              </Typography>
            </Container>
          </Box>
        </footer>
      </body>
    </html>
  );
}
