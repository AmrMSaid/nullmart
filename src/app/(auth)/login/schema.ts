import z from "zod";

export const formSchema = z.object({
  email: z.string().nonempty("Email address is required"),
  password: z
    .string()
    .nonempty("Password is required")
    .min(6, "Password must be at least 6 characters"),
});
