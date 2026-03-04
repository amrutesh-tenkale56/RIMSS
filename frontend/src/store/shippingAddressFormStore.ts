import { type StateCreator } from "zustand";
import { type ShippingAddressFormState } from "./types";

// Initial state for shipping address form
export const shippingAddressFormInitialState: Pick<
  ShippingAddressFormState,
  "form"
> = {
  form: {
    fullName: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "",
    contactNumber: "",
  },
};

// Actions for shipping address form
export const shippingAddressFormActions: StateCreator<
  ShippingAddressFormState,
  [],
  [],
  ShippingAddressFormState
> = (set, get) => ({
  ...shippingAddressFormInitialState,
  isFormComplete: () => {
    const { fullName, address, city, state, zip, country, contactNumber } =
      get().form;
    return (
      fullName !== "" &&
      address !== "" &&
      city !== "" &&
      state !== "" &&
      zip !== "" &&
      country !== "" &&
      contactNumber !== ""
    );
  },
  setForm: (form) => set({ form }),
  resetForm: () =>
    set({
      form: {
        fullName: "",
        address: "",
        city: "",
        state: "",
        zip: "",
        country: "",
        contactNumber: "",
      },
    }),
});
