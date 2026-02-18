import PaymentForm from "@/app/payment/PaymentForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Payment | Nullmart",
  description: "Complete your purchase securely on Nullmart.",
};

export default function PaymentPage() {
  return (
    <div>
      <div className="flex flex-col gap-6 justify-center items-center">
        <PaymentForm />
      </div>
    </div>
  );
}
