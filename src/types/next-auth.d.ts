import { UserInterface } from "@/app/(auth)/login/types";
import NextAuth, { User } from "next-auth";
import { JWT } from "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: UserInterface;
    token: string;
  }

  interface User {
    user: UserInterface;
    token: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT extends User {}
}
