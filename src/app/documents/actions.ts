"use server";

import { redirect } from "next/navigation";
import { db, repo, nextId } from "@/lib/db";
import { getCurrentUser, hasRole } from "@/lib/auth";
import {
  requiredString,
  optionalString,
  ValidationError
} from "@/lib/validation";
import type { DocumentType } from "@/lib/types";
import { promises as fs } from "fs";
import path from "path";

const UPLOAD_DIR = path.join(process.cwd(), "data", "uploads");

async function ensureUploadDir() {
  try {
    await fs.access(UPLOAD_DIR);
  } catch {
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
  }
}

const TYPES: DocumentType[] = [
  "rate_confirmation",
  "bol",
  "pod",
  "insurance",
  "permit",
  "invoice",
  "other"
];

export async function uploadDocumentAction(formData: FormData): Promise<void> {
  try {
    const actor = getCurrentUser();
    if (!actor || !hasRole(actor, "dispatcher")) {
      throw new ValidationError("Not authorized to upload documents");
    }
    await ensureUploadDir();

    const file = formData.get("file") as File;
    if (!(file instanceof File) || file.size === 0) {
      throw new ValidationError("File is required", "file");
    }

    const type = formData.get("type") as DocumentType;
    if (!TYPES.includes(type)) {
      throw new ValidationError("Invalid document type", "type");
    }

    const name = requiredString(formData.get("name"), "Name", { max: 255 });
    const entityType = formData.get("entityType") as "load" | "driver" | "truck" | "trailer" | "company" | "customer" | "broker";
    if (!["load","driver","truck","trailer","company","customer","broker"].includes(entityType)) {
      throw new ValidationError("Invalid entity type", "entityType");
    }

    const entityId = requiredString(formData.get("entityId"), "Entity ID");
    const notes = optionalString(formData.get("notes"));

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const safeName = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;
    const filePath = path.join(UPLOAD_DIR, safeName);
    await fs.writeFile(filePath, buffer);

    const fileUrl = `/uploads/${safeName}`;

    const doc = {
      id: nextId("doc"),
      companyId: actor.companyId,
      type,
      name,
      entityType,
      entityId,
      fileUrl,
      uploadedAt: new Date().toISOString(),
      uploadedBy: actor.id,
      notes
    };
    await repo.create("documents", doc as any);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Upload failed";
    redirect(`/documents/new?error=${encodeURIComponent(msg)}`);
  }
  redirect("/documents");
}

export async function updateDocumentAction(formData: FormData): Promise<void> {
  try {
    const actor = getCurrentUser();
    if (!actor || !hasRole(actor, "dispatcher")) {
      throw new ValidationError("Not authorized to update documents");
    }
    const id = requiredString(formData.get("id"), "Document");
    const doc = db.documents.find((d) => d.id === id);
    if (!doc) {
      throw new ValidationError("Document not found");
    }

    const name = requiredString(formData.get("name"), "Name", { max: 255 });
    const type = formData.get("type") as DocumentType;
    if (!TYPES.includes(type)) {
      throw new ValidationError("Invalid document type", "type");
    }
    const entityType = formData.get("entityType") as "load" | "driver" | "truck" | "trailer" | "company" | "customer" | "broker";
    if (!["load","driver","truck","trailer","company","customer","broker"].includes(entityType)) {
      throw new ValidationError("Invalid entity type", "entityType");
    }
    const entityId = requiredString(formData.get("entityId"), "Entity ID");
    const notes = optionalString(formData.get("notes"));

    await repo.update("documents", id, {
      name,
      type,
      entityType,
      entityId,
      notes
    } as any);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Update failed";
    const id = String(formData.get("id") || "");
    redirect(`/documents/${id}/edit?error=${encodeURIComponent(msg)}`);
  }
  const id = String(formData.get("id") || "");
  redirect(`/documents/${id}`);
}

export async function deleteDocumentAction(formData: FormData): Promise<void> {
  const actor = getCurrentUser();
  if (!actor || !hasRole(actor, "dispatcher")) return;
  const id = formData.get("id") as string;
  const doc = db.documents.find((d) => d.id === id);
  if (!doc) return;
  try {
    await fs.unlink(path.join(process.cwd(), doc.fileUrl));
  } catch {
    // ignore if file missing
  }
  await repo.remove("documents", id);
}