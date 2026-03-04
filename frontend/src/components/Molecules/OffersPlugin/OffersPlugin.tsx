"use client";
import React from "react";
import { OffersTheme, type OffersProps } from "./types";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Box from "@mui/material/Box";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";

const OFFERS = [
  {
    title: "Seasonal sale: up to 15% off select items",
    description: "Limited time only. See product details for eligibility.",
  },
  {
    title: "Free shipping over ₹100",
    description: "Applies to standard delivery in India.",
  },
];

export function OffersPlugin({ theme = OffersTheme.LIGHT }: OffersProps) {
  const style =
    theme === OffersTheme.DARK
      ? { background: "#0f172a", color: "#e2e8f0" }
      : { background: "#ecfeff", color: "#0e7490" };

  return (
    <Box sx={{ mb: 2 }}>
      <Card
        variant="outlined"
        sx={{
          borderRadius: 2,
          bgcolor: style.background,
          color: style.color,
          boxShadow: 0,
        }}
      >
        <CardContent>
          <Box display="flex" alignItems="center" mb={1}>
            <LocalOfferIcon sx={{ mr: 1, color: style.color }} />
            <Typography variant="h6" fontWeight="bold">
              Latest Offers
            </Typography>
          </Box>
          <List dense sx={{ pl: 2 }}>
            {OFFERS.map((offer, idx) => (
              <ListItem key={idx} disablePadding sx={{ mb: 1 }}>
                <Box>
                  <Typography variant="body2" fontWeight={500}>
                    {offer.title}
                  </Typography>
                  <Typography variant="caption" color="inherit">
                    {offer.description}
                  </Typography>
                </Box>
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>
    </Box>
  );
}

export { OffersTheme, type OffersProps };
