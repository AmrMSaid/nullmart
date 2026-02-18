import Products from "@/app/products/components/Products";
import { Params } from "next/dist/server/request/params";
import { getSubcategory } from "../../../actions";
import { Subcategory } from "../../../types";
import { getAllProducts } from "@/app/products/actions";
import { Product } from "@/app/products/types";
import Heading from "@/components/Heading";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Categories | Nullmart",
  description:
    "Explore the categories and subcategories of products available on Nullmart.",
};

export default async function SubcategoryPage({ params }: { params: Params }) {
  const { subcategoryId } = (await params) as any;
  const subcategory: { data: Subcategory } =
    await getSubcategory(subcategoryId);
  const { data: products }: { data: Product[] } = await getAllProducts();

  const filteredProducts = products.filter((product) =>
    product?.subcategory?.some((sub) => {
      if (typeof sub === "string") return sub === subcategory.data?._id;
      return sub?._id === subcategory.data?._id;
    }),
  );

  return (
    <div className="min-h-96">
      <Heading title={subcategory?.data?.name} />
      <Products products={filteredProducts} />
    </div>
  );
}
