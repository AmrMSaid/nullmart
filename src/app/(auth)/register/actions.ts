"use server"

import z from "zod";
import { formSchema } from "./schema";

export async function register(data: z.infer<typeof formSchema>) {
  try {
    const res = await fetch(`${process.env.API_URL}/auth/signup`, {
      method: "post",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json",
      },
    });
    const finalData = await res.json();
    if (!res.ok) {
      return {
        success: false,
        message: finalData?.message ?? "Registration failed",
      };
    }
    return { success: true, data: finalData };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return { success: false, message };
  }
}
