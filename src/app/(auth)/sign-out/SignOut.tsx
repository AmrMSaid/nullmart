"use client";

import { DropdownMenuItem } from "@radix-ui/react-dropdown-menu";
import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function SignOut() {
  const router = useRouter();
  const handleSignOut = async () => {
    try {
      await signOut({ redirect: false });
      router.push("/");
      router.refresh();
      toast.success("Signed out");
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      toast.error(message || "Sign out failed");
    }
  };

  return (
    <DropdownMenuItem
      onClick={handleSignOut}
      className="focus:bg-accent focus:text-accent-foreground
      data-[variant=destructive]:text-destructive
      data-[variant=destructive]:focus:bg-destructive/10
      dark:data-[variant=destructive]:focus:bg-destructive/20
      data-[variant=destructive]:focus:text-destructive
      data-[variant=destructive]:*:[svg]:text-destructive!
      [&_svg:not([class*='text-'])]:text-muted-foreground relative flex
      cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-sm
      outline-hidden select-none data-disabled:pointer-events-none
      data-disabled:opacity-50 data-inset:pl-8 [&_svg]:pointer-events-none
      [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
    >
      <LogOut className="mt-0.5" />
      Sign out
    </DropdownMenuItem>
  );
}
