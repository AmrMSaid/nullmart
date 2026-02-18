"use client";

import { Heart } from "lucide-react";
import { useWishlist } from "../WishlistProvider";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function AddToWishlist({ productId }: { productId: string }) {
  const { isInWishlist, addToWishlist, removeFromWishlist, isLoading } =
    useWishlist();
  const session = useSession();
  const router = useRouter();
  const inWishlist = isInWishlist(productId);

  function handleAddToWishlist(productId: string) {
    if (!session.data) {
      toast("Log in or create account", { icon: <Heart /> });
      router.push("/login");
    } else {
      if (inWishlist) {
        removeFromWishlist(productId);
      } else {
        addToWishlist(productId);
      }
    }
  }

  return isLoading ? null : (
    <button onClick={() => handleAddToWishlist(productId)}>
      {inWishlist ? (
        <Heart className="cursor-pointer fill-red-500" />
      ) : (
        <Heart className="cursor-pointer hover:fill-red-300" />
      )}
    </button>
  );
}
