import { getUserOrders } from "./actions";
import Orders from "./Orders";

import { Order } from "./types";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Orders | Nullmart",
  description: "View your order history and details on Nullmart.",
};

export default async function AllOrders() {
  const response = await getUserOrders();
  const orders: Order[] = response?.data ?? response ?? [];

  return <Orders orders={orders} />;
}
