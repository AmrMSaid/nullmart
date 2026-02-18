"use client";

import { getUserCart } from "@/app/cart/actions";
import { createContext, useContext, useEffect, useState } from "react";
import { CartContextValue, CartResponse } from "./types";

const defaultContextValue: CartContextValue = {
  cart: null,
  setCartItems: () => {},
  refreshCart: async () => {},
  numOfCartItems: 0,
  cartId: "",
  setNumOfCartItems: () => {},
  setLoadingId: () => {},
  loadingId: "",
};

export const cartContext = createContext<CartContextValue>(defaultContextValue);

export default function CartContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [cartId, setCartId] = useState("");
  const [numOfCartItems, setNumOfCartItems] = useState(0);
  const [cart, setCartItems] = useState<CartResponse | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  async function getData() {
    try {
      const userCart = await getUserCart();
      if (!userCart) {
        setCartItems(null);
      } else {
        setCartId(userCart.cartId);
        setNumOfCartItems(userCart.numOfCartItems);
        setCartItems(userCart);
      }
    } catch (error) {
      setCartItems(null);
    }
  }

  useEffect(function () {
    getData();
  }, []);

  return (
    <cartContext.Provider
      value={{
        cart,
        setCartItems,
        refreshCart: getData,
        numOfCartItems,
        cartId,
        setNumOfCartItems,
        setLoadingId,
        loadingId,
      }}
    >
      {children}
    </cartContext.Provider>
  );
}

export function useCart() {
  return useContext(cartContext);
}
