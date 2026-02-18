import { Button } from "@/components/ui/button";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/utils/formats";
import Link from "next/link";
import { useCart } from "../CartProvider";

export default function CartCheckout() {
  const { cart } = useCart() as any;

  return (
    <>
      <CardHeader>
        <CardTitle className="text-lg">Order summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span>{formatCurrency(cart.data?.totalCartPrice)}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Shipping</span>
          <span>Free</span>
        </div>
        <Separator />
        <div className="flex items-center justify-between text-base font-semibold">
          <span>Total</span>
          <span>{formatCurrency(cart.data?.totalCartPrice)}</span>
        </div>
        <div className="space-y-2 mt-8">
          <Button className="w-full">
            <Link href="/payment">Checkout</Link>
          </Button>
          <Button variant="ghost" className="w-full">
            <Link href="/products">Continue shopping</Link>
          </Button>
        </div>
      </CardContent>
    </>
  );
}
