import type { Dispatch, SetStateAction } from "react";
import { Product } from "../products/types";

export interface CartResponse {
  status: string;
  numOfCartItems: number;
  message?: string;
  cartId: string;
  data: Data;
}

export interface Data {
  _id: string;
  cartOwner: string;
  products: CartItem[];
  createdAt: string;
  updatedAt: string;
  __v: number;
  totalCartPrice: number;
}

export interface CartItem {
  count: number;
  _id: string;
  product: Product;
  price: number;
}

export type CartContextValue = {
  cart: CartResponse | null;
  setCartItems: Dispatch<SetStateAction<CartResponse | null>>;
  refreshCart: () => Promise<void>;
  numOfCartItems: number;
  cartId: string;
  setNumOfCartItems: Dispatch<SetStateAction<number>>;
  setLoadingId: Dispatch<SetStateAction<string | null>>;
  loadingId: string | null;
};
