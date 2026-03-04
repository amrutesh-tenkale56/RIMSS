"use client";

import React from "react";
import dynamic from "next/dynamic";
import { Accordion, ShippingAddressForm } from "@/components";
import { useCentralStore } from "@/store";
import { AccordionSection } from "./types";
import { useState } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Container from "@mui/material/Container";

const CheckoutStripe = dynamic(
  () => import("@/components").then(({ CheckoutStripe }) => CheckoutStripe),
  {
    ssr: false,
  },
);

export default function CheckoutPage() {
  const [openAccordion, setOpenAccordion] = useState<AccordionSection>(
    AccordionSection.Address,
  );
  const isFormComplete = useCentralStore((state) => state.isFormComplete);

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="80vh"
      >
        <Card
          sx={{
            width: "100%",
            p: 2,
            borderRadius: 2,
            boxShadow: 3,
          }}
        >
          <CardContent>
            <Typography variant="h4" component="h2" fontWeight={600} mb={2}>
              Checkout
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={3}>
              Test mode: use a Stripe test card (e.g., 4242 4242 4242 4242) with
              any valid future date & any CVC.
            </Typography>
            <Stack spacing={3}>
              <Accordion
                header="Shipping Address"
                panel={
                  <ShippingAddressForm
                    onSubmit={() => {
                      if (isFormComplete()) {
                        setOpenAccordion(AccordionSection.Payment);
                      }
                    }}
                  />
                }
                accordionState={openAccordion === AccordionSection.Address}
                onToggle={() =>
                  setOpenAccordion(
                    openAccordion === AccordionSection.Address
                      ? AccordionSection.Payment
                      : AccordionSection.Address,
                  )
                }
              />
              <Accordion
                header="Payment"
                panel={
                  <CheckoutStripe
                    disabled={
                      openAccordion !== AccordionSection.Payment ||
                      !isFormComplete()
                    }
                  />
                }
                accordionState={openAccordion === AccordionSection.Payment}
              />
            </Stack>
          </CardContent>
        </Card>
      </Box>
      <br />
    </Container>
  );
}
