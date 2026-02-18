import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import { Star } from "lucide-react";
import Link from "next/link";
import { formatNumber } from "@/utils/formats";
import { Product } from "../types";
import ProductFooter from "./ProductFooter";

export default function Products({ products }: { products: Product[] }) {
  products?.sort((a, b) => a.category.name.localeCompare(b.category.name));

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {products?.map((product) => (
        <div key={product.id} className="p-2">
          <Card className="overflow-hidden pt-0">
            <div>
              <div>
                <Link href={`/products/${product.id}`}>
                  <Image
                    src={product.imageCover}
                    alt={product.title}
                    width={200}
                    height={150}
                    className="relative z-20 w-full object-cover"
                    loading="eager"
                  />
                </Link>
              </div>
              <CardHeader className="mt-3">
                <CardDescription>
                  <Link
                    href={`/brands/${product.brand?._id}`}
                    className="hover:underline"
                  >
                    {product.brand?.name}
                  </Link>
                </CardDescription>
                <CardTitle className="line-clamp-1 pb-0.5">
                  <Link
                    href={`/products/${product.id}`}
                    className="hover:underline"
                  >
                    {product.title}
                  </Link>
                </CardTitle>
                <CardDescription>
                  <Link
                    href={`/categories/${product.category?._id}`}
                    className="hover:underline"
                  >
                    {product.category?.name}
                  </Link>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex justify-between items-center pt-2 mb-4">
                <div className="flex items-center">
                  <Star className="text-yellow-400 fill-yellow-400" />
                  <span className="ml-1">{product.ratingsAverage}</span>
                </div>
                <div className="flex items-baseline">
                  <span className="text-sm me-0.5">EGP</span>
                  <CardTitle className="text-xl">
                    {formatNumber(product.price)}
                  </CardTitle>
                </div>
              </CardContent>
              <ProductFooter productId={product.id} />
            </div>
          </Card>
        </div>
      ))}
    </div>
  );
}
