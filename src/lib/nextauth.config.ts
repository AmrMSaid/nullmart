import { LoginResponse } from "@/app/(auth)/login/types";
import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Nullmart",
      credentials: {
        email: {},
        password: {},
      },
      async authorize(values) {
        const response = await fetch(`${process.env.API_URL}/auth/signin`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: values?.email,
            password: values?.password,
          }),
        });
        const payload: LoginResponse = await response.json();
        if (payload.message === "success") {
          return {
            id: payload.user.email,
            user: payload.user,
            token: payload.token,
          };
        }
        throw new Error((payload as any).error || "Invalid credentials");
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user: userResponse }) {
      if (userResponse) {
        token.user = userResponse.user;
        token.token = userResponse.token;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user = token.user;
        session.token = token.token;
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
};
