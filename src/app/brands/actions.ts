"use server";

import { Brand } from "./types";

export async function getAllBrands() {
  const response = await fetch(`${process.env.API_URL}/brands`);
  const data = await response.json();
  return data;
}

export async function getBrand(brandId: { data: Brand }) {
  const response = await fetch(`${process.env.API_URL}/brands/${brandId}`);
  const { data: products } = await response.json();
  return products;
}
