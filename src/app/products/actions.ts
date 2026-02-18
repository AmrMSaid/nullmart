"use server";

import { Product, ProductsResponse } from "./types";

export async function getAllProducts() {
  const response = await fetch(`${process.env.API_URL}/products`);
  const data: ProductsResponse = await response.json();
  return data;
}

export async function getProduct(productId: { data: Product }) {
  const response = await fetch(`${process.env.API_URL}/products/${productId}`);
  const { data: product }: { data: Product } = await response.json();
  return product;
}
