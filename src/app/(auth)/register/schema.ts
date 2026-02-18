import z from "zod";

export const formSchema = z
  .object({
    name: z.string().nonempty("Name is required"),
    email: z.string().nonempty("Email address is required"),
    password: z
      .string()
      .nonempty("Password is required")
      .min(6, "Password must be at least 6 characters"),
    rePassword: z.string(),
    phone: z.string().nonempty("Phone number is required"),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords don't match",
    path: ["rePassword"],
  });
