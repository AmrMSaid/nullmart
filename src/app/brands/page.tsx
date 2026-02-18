import { getAllBrands } from "./actions";
import { getAllProducts } from "../products/actions";
import { BrandsResponse } from "./types";
import Brands from "./Brands";
import { Metadata } from "next";

const BrandsComponent = Brands as any;

export const metadata: Metadata = {
  title: "Brands | Nullmart",
  description: "Explore the brands available on Nullmart.",
};

export default async function AllBrandsPage() {
  const brandsResp = await getAllBrands().catch(() => {
    return null;
  });

  const productsResp = await getAllProducts().catch(() => {
    return null;
  });

  const brands = (brandsResp && (brandsResp as BrandsResponse).data) || [];
  const products = (productsResp && (productsResp as any).data) || [];

  return (
      <BrandsComponent brands={brands} products={products} />
  );
}
