import LoginForm from "@/app/(auth)/login/LoginForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login | Nullmart",
  description: "Login to your Nullmart account.",
};

export default function LoginPage() {
  return (
    <div>
      <div className="flex flex-col gap-6 justify-center items-center">
        <LoginForm />
      </div>
    </div>
  );
}
