"use server";

import { authOptions } from "@/lib/nextauth.config";
import { getServerSession } from "next-auth";
import { ShippingAddress } from "./types";

export async function cashOrder(
  cartId: string,
  shippingAddress: ShippingAddress,
) {
  const session = await getServerSession(authOptions);

  const response = await fetch(`${process.env.API_URL}/orders/${cartId}`, {
    method: "POST",
    body: JSON.stringify({ shippingAddress }),
    headers: {
      token: session?.token as string,
      "Content-Type": "application/json",
    },
  });
  const contentType = response.headers.get("content-type") ?? "";
  const data = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  return {
    ok: response.ok,
    status: response.status,
    data,
  };
}

export async function visaOrder(
  cartId: string,
  shippingAddress: ShippingAddress,
) {
  const session = await getServerSession(authOptions);
  //https://ecommerce.routemisr.com/api/v1/orders/checkout-session/66c91634ed0dc0016c217bb3?url=http://localhost:3000
  const response = await fetch(
    `${process.env.API_URL}/orders/checkout-session/${cartId}?url=${process.env.NEXTAUTH_URL}`,
    {
      method: "POST",
      body: JSON.stringify({ shippingAddress }),
      headers: {
        token: session?.token as string,
        "Content-Type": "application/json",
      },
    },
  );
  const contentType = response.headers.get("content-type") ?? "";
  const data = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  return {
    ok: response.ok,
    status: response.status,
    data,
  };
}
