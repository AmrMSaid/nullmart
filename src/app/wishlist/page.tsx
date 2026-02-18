import { Metadata } from "next";
import { ProductsResponse } from "../products/types";
import { getUserWishlistAction } from "./actions";
import Wishlist from "./components/Wishlist";

export const metadata: Metadata = {
  title: "Wishlist | Nullmart",
  description: "View and manage your wishlist on Nullmart.",
};

export default async function WishlistPage() {
  const { data: products }: ProductsResponse = await getUserWishlistAction();

  return <Wishlist products={products} />;
}
