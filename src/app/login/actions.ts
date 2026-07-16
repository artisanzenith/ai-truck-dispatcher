"use server";

import { redirect } from "next/navigation";
import { authenticate, createSession } from "@/lib/auth";

export async function loginAction(formData: FormData): Promise<void> {
  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");
  const user = authenticate(email, password);
  if (!user) {
    redirect("/login?error=invalid");
  }
  createSession(user.id);
  redirect("/");
}
