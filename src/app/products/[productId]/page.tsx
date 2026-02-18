import { Params } from "next/dist/server/request/params";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Star } from "lucide-react";
import Slider from "@/components/Slider";
import { Product } from "./../types";
import { getProduct } from "../actions";
import ProductFooter from "../components/ProductFooter";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products | Nullmart",
  description: "Discover a wide range of products available on Nullmart.",
};

export default async function ProductDetailsPage({
  params,
}: {
  params: Params;
}) {
  const { productId } = (await params) as any;
  const product: Product = await getProduct(productId);

  return (
    <Card className="container xl:w-[80%] mx-auto grid grid-cols-1 md:grid-cols-3 items-center min-h-96">
      <div>
        <Slider images={product?.images} title={product?.title} />
      </div>
      <div className="col-span-2 space-y-5 p-4">
        <CardHeader className="mt-2">
          <CardDescription>
            <Link
              href={`/brands/${product.brand?._id}`}
              className="hover:underline"
            >
              {product.brand?.name}
            </Link>
          </CardDescription>
          <CardTitle>{product?.title}</CardTitle>
          <CardDescription>
            <Link
              href={`/categories/${product.category?._id}`}
              className="hover:underline"
            >
              {product.category?.name}
            </Link>
          </CardDescription>
          <CardDescription>{product?.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-between items-center pt-2">
          <div className="flex items-center">
            <Star className="text-yellow-400 fill-yellow-400" />
            <span className="ml-1">{product?.ratingsAverage}</span>
          </div>
          <div className="flex items-baseline">
            <CardTitle className="text-xl">{product?.price} </CardTitle>
            <span className="text-sm font-semibold ms-1"> EGP</span>
          </div>
        </CardContent>
        <div className="xl:w-1/2 xl:justify-self-end">
          <ProductFooter productId={product?.id} />
        </div>
      </div>
    </Card>
  );
}
