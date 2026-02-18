"use server";

import { authOptions } from "@/lib/nextauth.config";
import { getServerSession } from "next-auth";

export async function getUserWishlistAction() {
  const session = await getServerSession(authOptions);

  const response = await fetch(`${process.env.API_URL}/wishlist`, {
    headers: {
      token: session?.token as string,
    },
  });
  const data = await response?.json();
  return data ?? [];
}

export async function addToWishlistAction(productId: string) {
  const session = await getServerSession(authOptions);

  if (session) {
    const response = await fetch(`${process.env.API_URL}/wishlist`, {
      method: "POST",
      body: JSON.stringify({ productId }),
      headers: {
        token: session?.token as string,
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();
    if (!response.ok) {
      console.log(response);
      throw new Error(data.message || "Something went wrong");
    }
    return data;
  } else {
    return null;
  }
}

export async function removeFromWishlistAction(productId: string) {
  const session = await getServerSession(authOptions);

  const response = await fetch(`${process.env.API_URL}/wishlist/${productId}`, {
    method: "DELETE",
    headers: {
      token: session?.token + "",
    },
  });
  const data = await response.json();

  return data;
}
