"use server";

import { Category } from "./types";

export async function getAllCategories() {
  const response = await fetch(`${process.env.API_URL}/categories`);
  const data = await response.json();
  return data;
}

export async function getCategory(categoryId: { data: Category }) {
  const response = await fetch(
    `${process.env.API_URL}/categories/${categoryId}`,
  );
  const data = await response.json();
  return data;
}

export async function getAllSubcategories() {
  const response = await fetch(`${process.env.API_URL}/subcategories`);
  const data = await response.json();
  return data;
}

export async function getSubcategory(subCategoryId: { data: Category }) {
  const response = await fetch(
    `${process.env.API_URL}/subcategories/${subCategoryId}`,
  );
  const data = await response.json();
  return data;
}

export async function getSubcategoriesOnCategory(categoryId: {
  data: Category;
}) {
  const response = await fetch(
    `${process.env.API_URL}/categories/${categoryId}/subcategories`,
  );
  const data = await response.json();
  return data;
}
