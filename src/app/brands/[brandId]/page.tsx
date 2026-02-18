import Products from "@/app/products/components/Products";
import { Brand } from "../types";
import { Params } from "next/dist/server/request/params";
import { ProductsResponse } from "@/app/products/types";
import { getBrand } from "../actions";
import { getAllProducts } from "@/app/products/actions";
import Heading from "@/components/Heading";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Brands | Nullmart",
  description: "Explore the brands available on Nullmart.",
};

export default async function BrandPage({ params }: { params: Params }) {
  const { brandId } = (await params) as any;
  const brand: Brand = await getBrand(brandId);
  const { data: products }: ProductsResponse = await getAllProducts();
  const filteredProducts = products.filter(
    (product) => product?.brand?.slug === brand?.slug,
  );

  return (
    <div className="min-h-96">
      <Heading title={filteredProducts[0]?.brand?.name} />
      <Products products={filteredProducts} />
    </div>
  );
}
