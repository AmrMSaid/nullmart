"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { WishlistApiResponse, WishlistContextValue } from "./types";
import {
  addToWishlistAction,
  getUserWishlistAction,
  removeFromWishlistAction,
} from "./actions";
import toast from "react-hot-toast";
import { Heart } from "lucide-react";

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  function getWishlistIds(response: WishlistApiResponse): string[] {
    return response.data.map((item) => item.id);
  }

  useEffect(() => {
    getUserWishlistAction()
      .then((data) => setItems(getWishlistIds(data)))
      .catch(() => setItems([]))
      .finally(() => setIsLoading(false));
  }, []);

  const isInWishlist = (productId: string) => items.includes(productId);

  const addToWishlist = async (productId: string) => {
    setItems((prev) =>
      prev.includes(productId) ? prev : [...prev, productId],
    );
    toast("Added to wishlist", {
      icon: <Heart className="fill-red-500" />,
    });
    try {
      await addToWishlistAction(productId);
    } catch {
      setItems((prev) => prev.filter((id) => id !== productId));
    }
  };

  const removeFromWishlist = async (productId: string) => {
    setItems((prev) => prev.filter((id) => id !== productId));
    toast("Removed from wishlist", {
      icon: <Heart />,
    });
    try {
      await removeFromWishlistAction(productId);
    } catch {
      setItems((prev) =>
        prev.includes(productId) ? prev : [...prev, productId],
      );
    }
  };

  return (
    <WishlistContext.Provider
      value={{
        items,
        setItems,
        isInWishlist,
        addToWishlist,
        removeFromWishlist,
        isLoading,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error();
  }
  return context;
}
