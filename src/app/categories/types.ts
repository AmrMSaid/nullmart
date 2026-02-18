import { Product } from "../products/types";

export interface CategoriesResponse {
  results: number;
  metadata: Metadata;
  data: Category[];
}

export interface Metadata {
  currentPage: number;
  numberOfPages: number;
  limit: number;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
  createdAt: string;
  updatedAt: string;
}

export interface SubcategoriesResponse {
  results: number;
  metadata: Metadata;
  data: Subcategory[];
}

export interface Metadata {
  currentPage: number;
  numberOfPages: number;
  limit: number;
}

export interface Subcategory {
  _id: string;
  name: string;
  slug: string;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export interface CategoriesProps {
  categories: Category[];
  subcategories: Subcategory[];
  products: Product[];
}

export interface CategoryProps {
  subcategories: Subcategory[];
  category: { data: Category };
  categoryId: string;
  products: Product[];
}