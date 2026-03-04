export interface ShippingAddressDataType {
  fullName: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  contactNumber: string;
}

export interface ShippingAddressFormProps {
  onSubmit: () => void;
}
