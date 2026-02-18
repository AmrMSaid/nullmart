import { Order } from "./types";

export function formatAddress(address?: Order["shippingAddress"]) {
  if (!address) return "—";
  const parts = [address.details, address.city].filter(Boolean);
  return parts.length ? parts.join(", ") : "—";
}
