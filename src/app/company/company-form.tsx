"use client";

import { useFormStatus } from "react-dom";
import { Input } from "@/components/ui/field";
import { updateCompanyAction } from "./actions";
import type { Company } from "@/lib/types";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="h-10 rounded-lg bg-brand-600 px-4 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-50"
    >
      {pending ? "Saving…" : "Save changes"}
    </button>
  );
}

export function CompanyForm({ company }: { company: Company }) {
  return (
    <form action={updateCompanyAction} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <Input label="Company name" name="name" defaultValue={company.name} required />
      <Input label="DOT Number" name="dotNumber" defaultValue={company.dotNumber} />
      <Input label="MC Number" name="mcNumber" defaultValue={company.mcNumber} />
      <Input label="Phone" name="phone" defaultValue={company.phone} />
      <Input label="Email" name="email" type="email" defaultValue={company.email} />
      <Input label="Address" name="address" defaultValue={company.address} />
      <Input label="City" name="city" defaultValue={company.city} />
      <Input label="State" name="state" defaultValue={company.state} />
      <Input label="ZIP" name="zip" defaultValue={company.zip} />
      <div className="sm:col-span-2">
        <SubmitButton />
      </div>
    </form>
  );
}
