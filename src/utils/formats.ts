export function formatNumber(num: number) {
  return new Intl.NumberFormat("en-US").format(num);
}

export function formatCurrency(num: number) {
  return new Intl.NumberFormat("en-us", {
    style: "currency",
    currency: "EGP",
  }).format(num);
}

export function formatDate(value?: string) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
