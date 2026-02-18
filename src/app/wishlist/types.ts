export interface WishlistContextValue {
  items: string[];
  setItems?: (ids: string[]) => void;
  isInWishlist: (productId: string) => boolean;
  addToWishlist: (productId: string) => Promise<void>;
  removeFromWishlist: (productId: string) => Promise<void>;
  isLoading: boolean;
}

export type WishlistApiResponse = {
  data: { id: string }[];
};
