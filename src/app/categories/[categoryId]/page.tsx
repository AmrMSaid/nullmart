import { Params } from "next/dist/server/request/params";
import { getAllSubcategories, getCategory } from "../actions";
import { Category, Subcategory } from "../types";
import { getAllProducts } from "@/app/products/actions";
import { Product } from "@/app/products/types";
import CategoryComp from "./CategoryComp";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Categories | Nullmart",
  description:
    "Explore the categories and subcategories of products available on Nullmart.",
};

export default async function CategoryPage({ params }: { params: Params }) {
  const { categoryId } = (await params) as any;
  const category: { data: Category } = await getCategory(categoryId);
  const { data: products }: { data: Product[] } = await getAllProducts();
  const { data: subcategories }: { data: Subcategory[] } =
    await getAllSubcategories();

  return (
    <CategoryComp
      subcategories={subcategories}
      category={category}
      categoryId={categoryId}
      products={products}
    />
  );
}
