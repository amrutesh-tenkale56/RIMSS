import React, { useState } from "react";
import { useCentralStore } from "../../../store";
import type {
  ShippingAddressFormProps,
  ShippingAddressDataType,
} from "./types";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";

const fields = [
  { name: "fullName", label: "Full Name", autoComplete: "name" },
  { name: "address", label: "Address", autoComplete: "street-address" },
  { name: "city", label: "City", autoComplete: "address-level2" },
  { name: "state", label: "State", autoComplete: "address-level1" },
  { name: "zip", label: "ZIP Code", autoComplete: "postal-code" },
  { name: "country", label: "Country", autoComplete: "country" },
  { name: "contactNumber", label: "Contact Number", autoComplete: "tel" },
] as const;

const validateField = (name: string, value: string) => {
  switch (name) {
    case "fullName":
      if (!value.trim()) return "Full Name is required.";
      if (value.trim().length < 2) return "Full Name is too short.";
      break;
    case "address":
      if (!value.trim()) return "Address is required.";
      break;
    case "city":
      if (!value.trim()) return "City is required.";
      break;
    case "state":
      if (!value.trim()) return "State is required.";
      break;
    case "zip":
      if (!/^\d{4,10}$/.test(value.trim()))
        return "ZIP Code should be 4-10 digits.";
      break;
    case "country":
      if (!value.trim()) return "Country is required.";
      break;
    case "contactNumber":
      if (!/^\+?\d{7,15}$/.test(value.trim()))
        return "Enter a valid contact number.";
      break;
    default:
      break;
  }
  return "";
};

export const ShippingAddressForm: React.FC<ShippingAddressFormProps> = ({
  onSubmit,
}) => {
  const { form, setForm, isFormComplete } = useCentralStore();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    fields.forEach((field) => {
      const error = validateField(field.name, form[field.name]);
      if (error) newErrors[field.name] = error;
    });
    setErrors(newErrors);

    if (Object.values(newErrors).every((err) => !err)) {
      onSubmit();
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Stack
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "auto",
            sm: "auto auto",
            md: "auto auto auto",
            lg: "auto auto auto auto",
          },
          columnGap: 2,
        }}
      >
        {fields.map((field) => (
          <TextField
            key={field.name}
            id={field.name}
            name={field.name}
            label={field.label}
            value={form[field.name]}
            onChange={handleChange}
            required
            autoComplete={field.autoComplete}
            error={!!errors[field.name]}
            helperText={errors[field.name] || " "}
            size="small"
            variant="outlined"
            sx={{ minHeight: 36 }}
            slotProps={{
              input: {
                "aria-invalid": !!errors[field.name],
                "aria-describedby": errors[field.name]
                  ? `${field.name}-error`
                  : undefined,
                style: { fontSize: "0.85rem", padding: "8px 12px" },
                sx: {
                  fontSize: "0.85rem",
                  height: 36,
                  minHeight: 36,
                  paddingY: 0,
                },
              },
              inputLabel: {
                sx: { fontSize: "0.85rem" },
              },
              formHelperText: {
                sx: { fontSize: "0.75rem", minHeight: 16, marginTop: 0.5 },
              },
            }}
          />
        ))}
      </Stack>
      <Button
        type="submit"
        variant="contained"
        color="primary"
        size="medium"
        disabled={!isFormComplete() || Object.values(errors).some((e) => !!e)}
        fullWidth
        sx={{
          fontWeight: "bold",
          mt: 1,
        }}
        aria-label="Submit Shipping Address"
      >
        Continue
      </Button>
    </form>
  );
};

export type { ShippingAddressFormProps, ShippingAddressDataType };
