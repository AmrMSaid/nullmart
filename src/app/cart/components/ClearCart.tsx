import { Button } from "@/components/ui/button";
import { CardFooter } from "@/components/ui/card";
import { Loader2, ShoppingCart } from "lucide-react";
import { useCart } from "../CartProvider";
import { CartResponse } from "../types";
import { clearCartAction } from "../actions";
import toast from "react-hot-toast";

export default function ClearCart() {
  const { setCartItems, setNumOfCartItems, setLoadingId, loadingId } =
    useCart();

  async function clearCart() {
    setLoadingId("clear");
    const response: CartResponse = await clearCartAction();
    try {
      if (response.message == "success") {
        setCartItems(null);
      }
      setNumOfCartItems(response.numOfCartItems ?? 0);
      toast("Cart cleared", { icon: <ShoppingCart /> });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      toast.error(message || "Error, try again");
    }
    setLoadingId(null);
  }

  return (
    <CardFooter className="text-xs text-muted-foreground">
      <Button
        onClick={() => clearCart()}
        disabled={loadingId == "clear"}
        variant="ghost"
        size="sm"
        className="px-2 ms-auto"
      >
        {loadingId == "clear" && <Loader2 className="animate-spin" />}
        Clear cart
      </Button>
    </CardFooter>
  );
}
