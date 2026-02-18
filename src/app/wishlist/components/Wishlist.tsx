"use client";

import Products from "../../products/components/Products";
import { Product } from "../../products/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useEffect } from "react";
import { useWishlist } from "../WishlistProvider";
import Heading from "@/components/Heading";

export default function Wishlist({ products }: { products: Product[] }) {
  const { setItems, items } = useWishlist();

  useEffect(() => {
    if (!setItems) return;
    if (!Array.isArray(products)) {
      setItems([]);
      return;
    }

    const productsIds = products
      .map((product) => (product.id ? product.id : (product as any)._id))
      .filter(Boolean) as string[];
    setItems(productsIds);
  }, [products, setItems]);

  if (!items.length) {
    return (
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-12">
        <Heading title={"Wishlist"} />
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center gap-4 py-16 text-center">
            <div className="rounded-full border bg-muted/50 p-4">
              <Heart className="h-6 w-6 text-muted-foreground" />
            </div>
            <div className="space-y-1">
              <CardTitle className="text-lg">Your wishlist is empty</CardTitle>
              <CardDescription>
                Browse products and add your favorites.
              </CardDescription>
            </div>
            <Button className="mt-2">
              <Link href="/products">Continue shopping</Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    );
  }

  return (
    <div className="min-h-96">
      <Heading title={"Wishlist"} />
      <Products products={products} />
    </div>
  );
}
