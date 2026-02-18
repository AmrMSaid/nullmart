"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import { Loader2, Minus, Plus, ShoppingCart } from "lucide-react";
import { formatCurrency } from "@/utils/formats";
import Link from "next/link";
import { useCart } from "../CartProvider";
import { CartResponse } from "../types";
import { deleteProductAction, updateProductAction } from "../actions";
import toast from "react-hot-toast";

export default function CartCard() {
  const { cart, setCartItems, setNumOfCartItems, setLoadingId, loadingId } =
    useCart();

  async function updateProductCount(productId: string, count: number) {
    setLoadingId(productId);
    const response: CartResponse = await updateProductAction(productId, count);
    if (response.status == "success") {
      setCartItems(response);
      setNumOfCartItems(response.numOfCartItems);
    }
    setLoadingId(null);
  }

  async function deleteCartProduct(productId: string) {
    setLoadingId(productId);
    const response: CartResponse = await deleteProductAction(productId);
    try {
      setNumOfCartItems(response.numOfCartItems);
      toast("Item removed", { icon: <ShoppingCart /> });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      toast.error(message || "Error, try again");
    }
    if (response.status == "success") {
      setCartItems(response);
    }
    setLoadingId(null);
  }

  return (
    <div className="space-y-4">
      {cart?.data?.products?.map((item) => (
        <Card key={item._id} className="overflow-hidden relative">
          {loadingId == item.product?.id && (
            <div className="absolute inset-0 bg-white/80 flex justify-center items-center z-10">
              <Loader2 className="animate-spin" />
            </div>
          )}
          <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
            <Link href={"/products/" + item.product?.id}>
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-md bg-muted">
                <Image
                  src={item.product?.imageCover}
                  alt={item.product?.title}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>
            </Link>
            <div className="flex-1 space-y-2">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <CardTitle className="text-base">
                    <Link
                      href={`/products/${item.product?.id}`}
                      className="hover:underline"
                    >
                      {item.product.title}
                    </Link>
                  </CardTitle>
                  <CardDescription className="text-xs mt-1">
                    <Link
                      href={`/brands/${item.product?.brand?._id}`}
                      className="hover:underline"
                    >
                      {item.product?.brand?.name}
                    </Link>
                    <span className="cursor-default"> • </span>
                    <Link
                      href={`/categories/${item.product?.category?._id}`}
                      className="hover:underline"
                    >
                      {item.product?.category?.name}
                    </Link>
                  </CardDescription>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">
                    {formatCurrency(item.price)}
                  </div>
                  <div className="text-lg font-semibold">
                    {formatCurrency(item.price * item.count)}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() =>
                      updateProductCount(item.product?._id, item.count - 1)
                    }
                    disabled={item.count == 1}
                    className="cursor-pointer p-0.5"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="cursor-default">{item.count}</span>
                  <button
                    onClick={() =>
                      updateProductCount(item.product?._id, item.count + 1)
                    }
                    disabled={item.count == item.product?.quantity}
                    className="cursor-pointer p-0.5"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <Button
                  onClick={() => deleteCartProduct(item.product?.id)}
                  disabled={loadingId == item.product?.id}
                  variant="ghost"
                  size="sm"
                  className="px-2 text-muted-foreground"
                >
                  Remove
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
