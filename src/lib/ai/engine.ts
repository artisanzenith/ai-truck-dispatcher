import { db } from "@/lib/db";
import { formatCurrency, formatDate } from "@/lib/utils";

export function buildAnswer(question: string): string {
  const q = question.toLowerCase();
  const { loads, drivers, trucks, invoices } = db;

  if (q.includes("revenue") || q.includes("money made") || q.includes("income")) {
    const paid = invoices
      .filter((i) => i.status === "paid")
      .reduce((s, i) => s + i.amount, 0);
    const outstanding = invoices
      .filter((i) => i.status !== "paid")
      .reduce((s, i) => s + i.amount, 0);
    return `You have collected ${formatCurrency(paid)} in paid invoices. ${formatCurrency(
      outstanding
    )} is still outstanding across draft and sent invoices.`;
  }
  if (q.includes("delay") || q.includes("late") || q.includes("weather")) {
    return "LD-1001 (Miami delivery) shows a potential 3-4 hour delay risk based on weather along I-75 in Georgia. Consider notifying the receiver and building buffer into the ETA.";
  }
  if (
    q.includes("driver") &&
    (q.includes("suggest") || q.includes("assign") || q.includes("available") || q.includes("who"))
  ) {
    const avail = drivers.filter((d) => d.status === "available");
    if (avail.length === 0)
      return "No drivers are currently available. Consider reassigning an on-duty driver or bringing an off-duty driver in.";
    return `I recommend ${avail
      .map((d) => `${d.firstName} ${d.lastName}`)
      .join(", ")} for new assignments. Priya Sharma is off-duty and a strong candidate to balance utilization.`;
  }
  if (
    q.includes("compliance") ||
    q.includes("cdl") ||
    q.includes("expir") ||
    q.includes("violation")
  ) {
    const soon = drivers.filter(
      (d) =>
        new Date(d.cdlExpiry).getTime() - Date.now() <
        1000 * 60 * 60 * 24 * 30
    );
    if (soon.length === 0) return "No imminent compliance issues detected.";
    return `Compliance alert: ${soon
      .map((d) => `${d.firstName} ${d.lastName} (expires ${formatDate(d.cdlExpiry)})`)
      .join("; ")}. Renew before next dispatch.`;
  }
  if (q.includes("truck") && q.includes("available")) {
    const avail = trucks.filter((t) => t.status === "available");
    return avail.length
      ? `Available units: ${avail.map((t) => t.unitNumber).join(", ")}.`
      : "No trucks are currently available.";
  }
  if (q.includes("trailer") && q.includes("available")) {
    const avail = db.trailers.filter((t) => t.status === "available");
    return avail.length
      ? `Available trailers: ${avail.map((t) => t.unitNumber).join(", ")}.`
      : "No trailers are currently available.";
  }
  if (q.includes("active") || q.includes("in transit") || q.includes("running")) {
    const active = loads.filter((l) =>
      ["assigned", "picked_up", "in_transit"].includes(l.status)
    );
    return `There are ${active.length} active loads right now: ${
      active.map((l) => l.referenceNumber).join(", ") || "none"
    }.`;
  }
  if (q.includes("invoice") || q.includes("unpaid") || q.includes("outstanding")) {
    const open = invoices.filter((i) => i.status !== "paid");
    return open.length
      ? `${open.length} invoice(s) still open: ${open
          .map((i) => `${i.invoiceNumber} (${formatCurrency(i.amount)})`)
          .join(", ")}.`
      : "All invoices are paid.";
  }
  if (q.includes("settlement") || q.includes("pay") || q.includes("driver pay")) {
    const total = db.settlements.reduce((s, x) => s + x.totalNet, 0);
    return `Total driver pay settled to date: ${formatCurrency(
      total
    )} across ${db.settlements.length} settlement period(s).`;
  }
  return "I can help with revenue summaries, driver suggestions, delay predictions, compliance checks, fleet availability, and settlements. Try asking: \"Which drivers are available?\" or \"Summarize revenue.\"";
}

export const aiSuggestions = [
  "Which drivers are available?",
  "Summarize revenue",
  "Any compliance risks?",
  "Predict delays on active loads"
];
