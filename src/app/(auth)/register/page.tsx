import RegisterForm from "@/app/(auth)/register/RegisterForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Signup | Nullmart",
  description: "Create an account on Nullmart.",
};

export default function RegisterPage() {
  return (
    <div>
      <div className="flex flex-col gap-6 justify-center items-center">
        <RegisterForm />
      </div>
    </div>
  );
}
