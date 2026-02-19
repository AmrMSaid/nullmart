"use client";

import { useCart } from "../CartProvider";
import CartCard from "./CartCard";
import ClearCart from "./ClearCart";
import CartCheckout from "./CartCheckout";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import Heading from "@/components/Heading";

export default function Cart() {
  const { cart } = useCart();
  const itemCount = cart?.numOfCartItems ?? cart?.data?.products?.length ?? 0;
  const isEmpty = itemCount === 0;

  if (isEmpty) {
    return (
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-12">
        <Heading title={"Cart"} />
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center gap-4 py-16 text-center">
            <div className="rounded-full border bg-muted/50 p-4">
              <ShoppingCart className="h-6 w-6 text-muted-foreground" />
            </div>
            <div className="space-y-1">
              <CardTitle className="text-lg">Your cart is empty</CardTitle>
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
    <section className="mx-auto w-full max-w-6xl px-4 py-10">
      <Heading title={`Cart (${itemCount})`} />
      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <CartCard />
        <aside className="space-y-4">
          <Card>
            <CartCheckout />
            <ClearCart />
          </Card>
        </aside>
      </div>
    </section>
  );
}
