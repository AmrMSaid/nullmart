"use client";

import Products from "@/app/products/components/Products";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { CategoryProps } from "../types";
import toast from "react-hot-toast";
import Heading from "@/components/Heading";
import { Truck } from "lucide-react";

export default function CategoryComp({
  subcategories,
  category,
  categoryId,
  products,
}: CategoryProps) {
  const filteredSubcategories = subcategories?.filter(
    (subcategory) => subcategory?.category === categoryId,
  );
  filteredSubcategories.sort((a, b) => a.slug.localeCompare(b.slug));
  const subsLenght = Object.keys(filteredSubcategories).length;

  function hasProducts(subId: string) {
    const filteredSubProducts = products?.filter((product) =>
      product?.subcategory?.some((sub) => {
        if (typeof sub === "string") return sub === subId;
        return sub?._id === subId;
      }),
    );
    const length = Object.keys(filteredSubProducts).length;
    return length > 0;
  }

  const filteredProducts = products?.filter(
    (product) => product?.category?.slug === category?.data?.slug,
  );

  return (
    <div className="min-h-96">
      <Heading title={filteredProducts[0]?.category?.name} />
      {subsLenght > 0 ? (
        <>
          <div className="w-full max-w-5xl px-4 py-4">
            <h2 className="text-2xl font-semibold tracking-tight">
              Subcategories
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {filteredSubcategories?.map((sub) => {
              const hasProds = hasProducts(sub._id);
              return (
                <div key={sub._id} className="p-2">
                  <Card className="overflow-hidden py-0">
                    <Link
                      href={
                        hasProds
                          ? `/categories/${categoryId}/subcategory/${sub._id}`
                          : `#`
                      }
                      onClick={(e) => {
                        if (!hasProds) {
                          e.preventDefault();
                          toast("No products yet", { icon: <Truck /> });
                        }
                      }}
                    >
                      <CardHeader className="mt-2">
                        <CardTitle className="p-1">{sub.name}</CardTitle>
                      </CardHeader>
                    </Link>
                  </Card>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        ""
      )}
      <div className="w-full max-w-5xl px-4 py-4">
        <h2 className="text-2xl font-semibold tracking-tight">All Products</h2>
      </div>
      <Products products={filteredProducts} />
    </div>
  );
}
