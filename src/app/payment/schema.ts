import z from "zod";

export const formSchema = z.object({
  details: z.string().nonempty("Name is required"),
  phone: z.string().nonempty("Phone number is required"),
  city: z.string().nonempty("City is required"),
  method: z.string().min(1, "Payment method is required"),
});
