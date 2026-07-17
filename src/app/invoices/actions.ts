"use server";

import { redirect } from "next/navigation";
import { db, repo, nextId } from "@/lib/db";
import { getCurrentUser, hasRole } from "@/lib/auth";
import {
  requiredString,
  optionalNumber,
  optionalDate,
  ValidationError
} from "@/lib/validation";
import type { InvoiceStatus } from "@/lib/types";

const STATUSES: InvoiceStatus[] = [
  "draft",
  "sent",
  "paid",
  "overdue",
  "void"
];

export async function createInvoiceAction(formData: FormData): Promise<void> {
  try {
    const actor = getCurrentUser();
    if (!actor || !hasRole(actor, "dispatcher")) {
      throw new ValidationError("Not authorized to manage invoices");
    }
    const invoice = {
      id: nextId("inv"),
      companyId: actor.companyId,
      invoiceNumber: requiredString(formData.get("invoiceNumber"), "Invoice number"),
      customerId: requiredString(formData.get("customerId"), "Customer"),
      loadIds: [],
      status: formData.get("status") as InvoiceStatus || "draft",
      amount: optionalNumber(formData.get("amount"), "Amount", { min: 0 }) ?? 0,
      issueDate: requiredString(formData.get("issueDate"), "Issue date"),
      dueDate: requiredString(formData.get("dueDate"), "Due date"),
      paidDate: optionalDate(formData.get("paidDate")),
      notes: formData.get("notes") as string || "",
      createdAt: new Date().toISOString()
    };
    await repo.create("invoices", invoice as any);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Create failed";
    redirect(`/invoices/new?error=${encodeURIComponent(msg)}`);
  }
  redirect("/invoices");
}

export async function updateInvoiceAction(formData: FormData): Promise<void> {
  try {
    const id = requiredString(formData.get("id"), "Invoice");
    const actor = getCurrentUser();
    if (!actor || !hasRole(actor, "dispatcher")) {
      throw new ValidationError("Not authorized to manage invoices");
    }
    const patch: any = {
      invoiceNumber: requiredString(formData.get("invoiceNumber"), "Invoice number"),
      customerId: requiredString(formData.get("customerId"), "Customer"),
      status: formData.get("status") as InvoiceStatus || "draft",
      amount: optionalNumber(formData.get("amount"), "Amount", { min: 0 }) ?? 0,
      issueDate: requiredString(formData.get("issueDate"), "Issue date"),
      dueDate: requiredString(formData.get("dueDate"), "Due date"),
      paidDate: optionalDate(formData.get("paidDate")),
      notes: formData.get("notes") as string || ""
    };
    await repo.update("invoices", id, patch);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Update failed";
    const id = String(formData.get("id") || "");
    redirect(`/invoices/${id}/edit?error=${encodeURIComponent(msg)}`);
  }
  const id = String(formData.get("id") || "");
  redirect(`/invoices/${id}`);
}

export async function deleteInvoiceAction(id: string): Promise<void> {
  const actor = getCurrentUser();
  if (!actor || !hasRole(actor, "dispatcher")) return;
  await repo.remove("invoices", id);
}