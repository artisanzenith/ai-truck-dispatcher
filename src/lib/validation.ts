// Lightweight, dependency-free validation helpers. Each validator returns a
// cleaned value or throws a typed ValidationError, keeping server actions safe.

export class ValidationError extends Error {
  field?: string;
  constructor(message: string, field?: string) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

export function requiredString(
  value: unknown,
  field: string,
  opts: { min?: number; max?: number } = {}
): string {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new ValidationError(`${field} is required`, field);
  }
  const v = value.trim();
  if (opts.min && v.length < opts.min) {
    throw new ValidationError(`${field} must be at least ${opts.min} chars`, field);
  }
  if (opts.max && v.length > opts.max) {
    throw new ValidationError(`${field} must be at most ${opts.max} chars`, field);
  }
  return v;
}

export function optionalString(value: unknown, max = 500): string | undefined {
  if (value === undefined || value === null || value === "") return undefined;
  if (typeof value !== "string") return undefined;
  return value.slice(0, max);
}

export function numberField(
  value: unknown,
  field: string,
  opts: { min?: number; max?: number; integer?: boolean } = {}
): number {
  const n = typeof value === "number" ? value : Number(value);
  if (Number.isNaN(n)) {
    throw new ValidationError(`${field} must be a number`, field);
  }
  if (opts.integer && !Number.isInteger(n)) {
    throw new ValidationError(`${field} must be a whole number`, field);
  }
  if (opts.min !== undefined && n < opts.min) {
    throw new ValidationError(`${field} must be >= ${opts.min}`, field);
  }
  if (opts.max !== undefined && n > opts.max) {
    throw new ValidationError(`${field} must be <= ${opts.max}`, field);
  }
  return n;
}

export function optionalNumber(
  value: unknown,
  field: string,
  opts: { min?: number; max?: number; integer?: boolean } = {}
): number | undefined {
  if (value === undefined || value === null || value === "") return undefined;
  return numberField(value, field, opts);
}

export function optionalDate(value: unknown): string | undefined {
  if (!value || typeof value !== "string") return undefined;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return undefined;
  return d.toISOString();
}

export function oneOf<T extends string>(
  value: unknown,
  allowed: readonly T[],
  field: string
): T {
  if (typeof value !== "string" || !allowed.includes(value as T)) {
    throw new ValidationError(`${field} is invalid`, field);
  }
  return value as T;
}

export function optionalOneOf<T extends string>(
  value: unknown,
  allowed: readonly T[]
): T | undefined {
  if (!value || typeof value !== "string") return undefined;
  return allowed.includes(value as T) ? (value as T) : undefined;
}

export function optionalId(value: unknown): string | undefined {
  if (!value || typeof value !== "string") return undefined;
  return value;
}
