import { AppShell } from "@/components/app-shell";
import { Bot } from "lucide-react";
import { aiSuggestions } from "@/lib/ai/engine";
import AIAssistantClient from "./ai-client";

export default function AIAssistantPage() {
  return (
    <AppShell>
      <div className="mb-5 flex items-center gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
          <Bot className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-xl font-semibold text-slate-900">AI Assistant</h2>
          <p className="text-sm text-slate-500">
            Operational intelligence that recommends, never dictates.
          </p>
        </div>
      </div>
      <AIAssistantClient suggestions={aiSuggestions} />
    </AppShell>
  );
}
