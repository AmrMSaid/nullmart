"use server";

import { CartResponse } from "@/app/cart/types";
import { authOptions } from "@/lib/nextauth.config";
import { getServerSession } from "next-auth";

export async function getUserCart() {
  const session = await getServerSession(authOptions);

  const response = await fetch(`${process.env.API_URL}/cart`, {
    headers: {
      token: session?.token as string,
    },
  });
  const data: CartResponse = await response?.json();
  return data;
}

export async function addToCartAction(productId: string) {
  const session = await getServerSession(authOptions);

  if (session) {
    const response = await fetch(`${process.env.API_URL}/cart`, {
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

export async function updateProductAction(productId: string, count: number) {
  const session = await getServerSession(authOptions);

  const response = await fetch(`${process.env.API_URL}/cart/${productId}`, {
    method: "PUT",
    headers: {
      token: session?.token + "",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ count }),
  });
  const data = await response.json();

  return data;
}

export async function deleteProductAction(productId: string) {
  const session = await getServerSession(authOptions);

  const response = await fetch(`${process.env.API_URL}/cart/${productId}`, {
    method: "DELETE",
    headers: {
      token: session?.token + "",
    },
  });
  const data = await response.json();

  return data;
}

export async function clearCartAction() {
  const session = await getServerSession(authOptions);

  const response = await fetch(`${process.env.API_URL}/cart`, {
    method: "DELETE",
    headers: {
      token: session?.token + "",
    },
  });
  const data = await response.json();

  return data;
}
