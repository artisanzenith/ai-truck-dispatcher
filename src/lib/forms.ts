import { ValidationError } from "./validation";

export function formDataToObject(formData: FormData): Record<string, any> {
  const obj: Record<string, any> = {};
  for (const [key, value] of formData.entries()) {
    obj[key] = value;
  }
  return obj;
}

export function parseFormErrors(err: unknown): string {
  if (err instanceof ValidationError) {
    return err.field ? `${err.field}: ${err.message}` : err.message;
  }
  if (err instanceof Error) return err.message;
  return "Something went wrong. Please try again.";
}
