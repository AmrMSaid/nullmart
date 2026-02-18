import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="w-full my-2 justify-self-center">
      <div className="container mx-auto flex flex-col items-center gap-6 py-24 text-center">
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
          Discover Unreal Products
        </h1>
        <p className="max-w-xl text-muted-foreground">
          Explore non-existent items, no delivery, no refunds.
        </p>
        <div className="flex gap-4">
          <Button size="lg">
            <Link href="/products">"Shop" Now</Link>
          </Button>
          <Button size="lg" variant="outline">
            <Link href="/categories">Browse Categories</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
