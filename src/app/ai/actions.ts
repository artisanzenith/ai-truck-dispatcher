"use server";

import { buildAnswer } from "@/lib/ai/engine";

export async function askAssistant(question: string): Promise<string> {
  if (!question.trim()) return "Please enter a question.";
  return buildAnswer(question);
}
