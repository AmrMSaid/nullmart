export type Order = {
  id?: string;
  _id?: string;
  createdAt?: string;
  totalOrderPrice?: number;
  paymentMethodType?: string;
  isDelivered?: boolean;
  isPaid?: boolean;
  shippingAddress?: {
    details?: string;
    city?: string;
    phone?: string;
  };
  cartItems?: Array<{
    product?: {
      id?: string;
      title?: string;
      imageCover?: string;
      price?: number;
    };
    count?: number;
    price?: number;
  }>;
};
