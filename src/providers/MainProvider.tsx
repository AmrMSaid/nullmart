"use client";

import React from "react";
import CartContextProvider from "../app/cart/CartProvider";
import { SessionProvider } from "next-auth/react";
import { WishlistProvider } from "@/app/wishlist/WishlistProvider";

export default function MainSessionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <SessionProvider>
        <WishlistProvider>
        <CartContextProvider>{children}</CartContextProvider>
        </WishlistProvider>
      </SessionProvider>
    </>
  );
}
