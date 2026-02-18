import AddToCart from "@/app/cart/components/AddToCart";
import AddToWishlist from "@/app/wishlist/components/AddToWishlist";
import { CardFooter } from "@/components/ui/card";

export default function ProductFooter({ productId }: { productId: string }) {
  return (
    <CardFooter className="gap-2">
      <AddToCart productId={productId} />
      <AddToWishlist productId={productId} />
    </CardFooter>
  );
}
