"use client";

import { CartResponse } from "@/app/cart/types";
import { Button } from "../../../components/ui/button";
import { Loader2, ShoppingCart } from "lucide-react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { addToCartAction } from "../actions";
import { useCart } from "../CartProvider";
import { useState } from "react";

export default function AddToCart({ productId }: { productId: string }) {
  const router = useRouter();
  const { setNumOfCartItems } = useCart();
  const [isLoading, setIsLoading] = useState(false);

  async function addToCart(productId: string) {
    // if (!productId) return;

    setIsLoading(true);
    try {
      const data: CartResponse = await addToCartAction(productId);
      if (data == null) {
        toast("Log in or create account", { icon: <ShoppingCart /> });
        router.push("/login");
      } else {
        setNumOfCartItems(data.numOfCartItems);
        toast("Added to cart", { icon: <ShoppingCart color="green" /> });
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      toast.error(message || "Error, try again");
    } finally {
      setIsLoading(false);
    }
  }
  return (
    <Button
      // key={productId}
      // data-product-id={productId}
      disabled={isLoading}
      onClick={() => addToCart(productId)}
      className="grow gap-2"
    >
      {isLoading ? <Loader2 className="animate-spin" /> : <ShoppingCart />}
      Add to cart
    </Button>
  );
}
