import { cn } from "@/lib/utils";

export function Input({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-slate-700">
        {label}
      </span>
      <input
        {...props}
        className={cn(
          "h-10 w-full rounded-lg border border-surface-border px-3 text-sm outline-none focus:border-brand-400",
          props.className
        )}
      />
    </label>
  );
}

export function Textarea({
  label,
  ...props
}: { label: string } & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-slate-700">
        {label}
      </span>
      <textarea
        {...props}
        className={cn(
          "w-full rounded-lg border border-surface-border px-3 py-2 text-sm outline-none focus:border-brand-400",
          props.className
        )}
      />
    </label>
  );
}

export function Select({
  label,
  children,
  ...props
}: { label: string } & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-slate-700">
        {label}
      </span>
      <select
        {...props}
        className={cn(
          "h-10 w-full rounded-lg border border-surface-border bg-surface px-3 text-sm outline-none focus:border-brand-400",
          props.className
        )}
      >
        {children}
      </select>
    </label>
  );
}
