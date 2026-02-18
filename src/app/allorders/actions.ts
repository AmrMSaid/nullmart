"use server";

import { authOptions } from "@/lib/nextauth.config";
import { getServerSession } from "next-auth";

async function verifyToken() {
  const session = await getServerSession(authOptions);
  const response = await fetch(`${process.env.API_URL}/auth/verifyToken`, {
    headers: {
      token: session?.token as string,
    },
  });
  const data = await response?.json();
  return data;
}

export async function getUserOrders() {
  const userData = await verifyToken();
  const response = await fetch(
    `${process.env.API_URL}/orders/user/${userData.decoded.id}`,
  );
  const data = await response.json();
  return data;
}
