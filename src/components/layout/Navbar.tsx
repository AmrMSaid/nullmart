"use client";

import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { ShoppingCart, UserIcon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import SignOut from "../../app/(auth)/sign-out/SignOut";
import { useCart } from "@/app/cart/CartProvider";
import { useSession } from "next-auth/react";
import { Badge } from "../ui/badge";

export default function Navbar() {
  const session = useSession();
  const { numOfCartItems } = useCart();

  return (
    <nav className="bg-white shadow py-4 sticky top-0 z-50">
      <div className="container md:w-[80%] mx-auto flex flex-col md:flex-row items-center justify-between font-semibold">
        <h1 className="text-2xl">
          <Link href={"/"}>Nullmart</Link>
        </h1>
        <div>
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/products">Products</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/brands">Brands</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/categories">Categories</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
        <div>
          <NavigationMenu>
            <NavigationMenuList>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <UserIcon className="size-6 cursor-pointer hover:bg-gray-200 box-content rounded-sm p-2" />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {session.data ? (
                    <>
                      <DropdownMenuLabel>
                        {session.data.user.name}
                      </DropdownMenuLabel>
                      <Link href={"/wishlist"}>
                        <DropdownMenuItem>Wishlist</DropdownMenuItem>
                      </Link>
                      <Link href={"/allorders"}>
                        <DropdownMenuItem>Orders</DropdownMenuItem>
                      </Link>
                      <SignOut />
                    </>
                  ) : (
                    <>
                      <Link href={"/login"}>
                        <DropdownMenuItem>Login</DropdownMenuItem>
                      </Link>
                      <Link href={"/register"}>
                        <DropdownMenuItem>Sign up</DropdownMenuItem>
                      </Link>
                    </>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
              {session.data ? (
                <>
                  <NavigationMenuItem>
                    <NavigationMenuLink asChild>
                      <Link href="/cart">
                        <ShoppingCart className="size-6 text-inherit" />
                      </Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                  <Badge variant="secondary">{numOfCartItems ?? 0}</Badge>
                </>
              ) : (
                ""
              )}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </div>
    </nav>
  );
}
