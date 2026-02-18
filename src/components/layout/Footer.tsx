import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="px-4 py-10">
        <div className="grid gap-8 md:grid-cols-3 container md:w-[80%] mx-auto ">
          <div>
            {/* <Link href={"/"}> */}
            <h3 className="text-lg font-semibold">
              <Link href={"/"}>Nullmart</Link>
            </h3>
            {/* </Link> */}
            <p className="mt-3 text-sm text-muted-foreground">
              High-quality products.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-medium">Quick Links</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/products"
                  className="hover:text-foreground transition-colors"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/brands"
                  className="hover:text-foreground transition-colors"
                >
                  Brands
                </Link>
              </li>
              <li>
                <Link
                  href="/categories"
                  className="hover:text-foreground transition-colors"
                >
                  Categories
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-medium">Contact</h4>
            <p className="mt-3 text-sm text-muted-foreground mb-2">
              support@nullmart.com
            </p>
            <p className="text-sm text-muted-foreground">+20 122 681 7189</p>
          </div>
        </div>
        <div className="mt-10 border-t pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Nullmart. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
