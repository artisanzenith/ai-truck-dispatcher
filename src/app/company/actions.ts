"use server";

import { redirect } from "next/navigation";
import { db, saveDb } from "@/lib/db";
import { getCurrentUser, hasRole } from "@/lib/auth";
import { requiredString, optionalString } from "@/lib/validation";

export async function updateCompanyAction(formData: FormData): Promise<void> {
  try {
    const actor = getCurrentUser();
    if (!hasRole(actor, "company_admin")) {
      throw new Error("Only company admins can edit the company");
    }
    const current = db.company;
    const patch = {
      name: requiredString(formData.get("name"), "Company name", { max: 160 }),
      dotNumber:
        optionalString(formData.get("dotNumber")) ?? current.dotNumber,
      mcNumber:
        optionalString(formData.get("mcNumber")) ?? current.mcNumber,
      address: optionalString(formData.get("address")) ?? current.address,
      city: optionalString(formData.get("city")) ?? current.city,
      state: optionalString(formData.get("state")) ?? current.state,
      zip: optionalString(formData.get("zip")) ?? current.zip,
      phone: optionalString(formData.get("phone")) ?? current.phone,
      email: optionalString(formData.get("email")) ?? current.email
    };
    db.company = { ...db.company, ...patch };
    saveDb();
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Update failed";
    redirect(`/company?error=${encodeURIComponent(msg)}`);
  }
  redirect("/company?saved=1");
}
