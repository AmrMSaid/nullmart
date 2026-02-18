import Link from "next/link";
import { formatCurrency, formatDate } from "@/utils/formats";
import { formatAddress } from "./utils";
import { Order } from "./types";

export default function Orders({ orders }: { orders: Order[] }) {
  return (
    <div className="min-h-96">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-6">
          <div className="rounded-xl border bg-background p-6 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Orders
                </h1>
                <h2 className="text-2xl font-semibold">
                  Your recent purchases
                </h2>
              </div>
              <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:opacity-90"
                >
                  Continue shopping
                </Link>
              </div>
            </div>
          </div>
          {orders.length === 0 ? (
            <div className="rounded-xl border bg-background p-8 text-center text-sm text-muted-foreground shadow-sm">
              No orders yet.
            </div>
          ) : (
            <div className="grid gap-4">
              {orders.map((order) => {
                const itemsCount =
                  order.cartItems?.reduce(
                    (sum, item) => sum + (item.count ?? 0),
                    0,
                  ) ?? 0;
                const total =
                  typeof order.totalOrderPrice === "number"
                    ? formatCurrency(order.totalOrderPrice)
                    : "—";
                return (
                  <div
                    key={order.id}
                    className="rounded-xl border bg-background p-6 shadow-sm"
                  >
                    <div className="flex flex-col gap-4 border-b pb-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-medium text-muted-foreground">
                            Order
                          </span>
                          <span className="text-sm font-semibold">
                            {order.id}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Placed {formatDate(order.createdAt)} • {itemsCount}{" "}
                          items
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-xs uppercase text-muted-foreground">
                            Total
                          </p>
                          <p className="text-lg font-semibold">{total}</p>
                        </div>
                      </div>
                    </div>
                    <div className="grid gap-6 pt-4 lg:grid-cols-[2fr_1fr]">
                      <div className="space-y-3">
                        <p className="text-sm font-medium">Items</p>
                        <div className="space-y-3">
                          {order.cartItems?.map((item) => (
                            <div
                              key={item.product?.title}
                              className="flex items-center justify-between rounded-lg border px-3 py-2"
                            >
                              <div>
                                <p className="text-sm font-medium">
                                  <Link
                                    href={`/products/${item.product?.id}`}
                                    className="hover:underline"
                                  >
                                    {item.product?.title ?? "Item"}
                                  </Link>
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  Qty {item.count ?? 0}
                                </p>
                              </div>
                              <p className="text-sm font-semibold">
                                {typeof item.price === "number"
                                  ? formatCurrency(item.price)
                                  : typeof item.product?.price === "number"
                                    ? formatCurrency(item.product.price)
                                    : "—"}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="rounded-lg border bg-muted/30 p-4">
                          <p className="text-sm font-medium">Shipping</p>
                          <p className="mt-2 text-sm text-muted-foreground">
                            {formatAddress(order.shippingAddress)}
                          </p>
                        </div>
                        <div className="rounded-lg border bg-muted/30 p-4">
                          <p className="text-sm font-medium">Payment</p>
                          <p className="mt-2 text-sm text-muted-foreground">
                            {order.paymentMethodType
                              ? order.paymentMethodType.toUpperCase()
                              : "—"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
