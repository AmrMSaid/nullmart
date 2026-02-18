import Heading from "@/components/Heading";
import { getAllProducts } from "./actions";
import Products from "./components/Products";
import { ProductsResponse } from "./types";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products | Nullmart",
  description: "Discover a wide range of products available on Nullmart.",
};

export default async function ProductsPage() {
  const { data: products }: ProductsResponse = await getAllProducts();

  return (
    <div className=" min-h-96">
      <Heading title={"All Products"} />
      <Products products={products} />
    </div>
  );
}
