import { Metadata } from "next";
import { getAllProducts } from "../products/actions";
import { Product } from "../products/types";
import Categories from "./Categories";
import { getAllCategories, getAllSubcategories } from "./actions";
import { CategoriesResponse, Subcategory } from "./types";

const CategoriesComponent = Categories as any;

export const metadata: Metadata = {
  title: "Categories | Nullmart",
  description:
    "Explore the categories and subcategories of products available on Nullmart.",
};

export default async function AllCategoriesPage() {
  const { data: products }: { data: Product[] } = await getAllProducts();
  const categoriesResp = await getAllCategories().catch(() => {
    return null;
  });
  const subcategoriesResp = await getAllSubcategories().catch(() => {
    return null;
  });

  const categories =
    (categoriesResp && (categoriesResp as CategoriesResponse).data) || null;
  const subcategories =
    (subcategoriesResp &&
      (subcategoriesResp as { data: Subcategory[] }).data) ||
    null;

  if (!categories || !subcategories) {
    return null;
  }

  return (
    <CategoriesComponent
      categories={categories}
      subcategories={subcategories}
      products={products}
    />
  );
}
