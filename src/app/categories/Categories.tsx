"use client";

import Image from "next/image";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import toast from "react-hot-toast";
import { CategoriesProps } from "./types";
import Link from "next/link";
import Heading from "@/components/Heading";
import { Truck } from "lucide-react";

export default function Categories({ categories, products }: CategoriesProps) {
  function hasProducts(categoryId: string) {
    const filteredProducts = products?.filter(
      (product) => product?.category?._id === categoryId,
    );
    const length = Object.keys(filteredProducts).length;
    return length > 0;
  }

  return (
    <div className="min-h-96">
      <Heading title={"Categories"} />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {categories?.map((category) => {
          const hasProds = hasProducts(category._id);
          return (
            <div key={category._id} className="p-2">
              <Card className="overflow-hidden py-0">
                <Link
                  href={hasProds ? `/categories/${category._id}` : `#`}
                  onClick={(e) => {
                    if (!hasProds) {
                      e.preventDefault();
                      toast("No products yet", { icon: <Truck /> });
                    }
                  }}
                >
                  <div>
                    <Image
                      src={category.image}
                      alt={category.name}
                      width={200}
                      height={150}
                      className="relative z-20 w-full object-cover"
                      loading="eager"
                    />
                  </div>
                  <CardHeader className="mt-2">
                    <CardTitle className="text-center p-1">
                      {category.name}
                    </CardTitle>
                  </CardHeader>
                </Link>
              </Card>
            </div>
          );
        })}
      </div>
    </div>
  );
}
