import z from "zod";
import { formSchema } from "./schema";

export type PaymentFormValues = z.infer<typeof formSchema>;

export type ShippingAddress = {
  details: string;
  phone: string;
  city: string;
};
