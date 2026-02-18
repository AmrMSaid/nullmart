"use client";

import { Card } from "@/components/ui/card";
import { BrandsProps } from "./types";
import Image from "next/image";
import Link from "next/link";
import toast from "react-hot-toast";
import Heading from "@/components/Heading";
import { Truck } from "lucide-react";

export default function Brands({ brands, products }: BrandsProps) {
  function hasProducts(brandId: string) {
    const filteredProducts = products?.filter(
      (product) => product?.brand?._id === brandId,
    );
    const length = Object.keys(filteredProducts).length;
    return length > 0;
  }

  return (
    <div className="min-h-96">
      <Heading title={"Brands"} />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {brands?.map((brand) => {
          const hasProds = hasProducts(brand._id);
          return (
            <div key={brand._id} className="p-2">
              <Card className="overflow-hidden py-0">
                <Link
                  href={hasProds ? `/brands/${brand._id}` : `#`}
                  onClick={(e) => {
                    if (!hasProds) {
                      e.preventDefault();
                      toast("No products yet", { icon: <Truck /> });
                    }
                  }}
                >
                  <div>
                    <Image
                      src={brand.image}
                      alt={brand.name}
                      width={200}
                      height={150}
                      className="relative z-20 w-full object-cover"
                      loading="eager"
                    />
                  </div>
                </Link>
              </Card>
            </div>
          );
        })}
      </div>
    </div>
  );
}
