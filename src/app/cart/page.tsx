import Cart from "@/app/cart/components/Cart";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cart | Nullmart",
  description: "View and manage the items in your shopping cart on Nullmart.",
};

export default async function CartPage() {
  return <Cart />;
}
