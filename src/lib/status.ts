import type { LoadStatus } from "@/lib/types";

export function loadStatusVariant(
  status: LoadStatus
): "default" | "success" | "warning" | "danger" | "info" | "brand" {
  switch (status) {
    case "draft":
      return "default";
    case "assigned":
    case "picked_up":
      return "info";
    case "in_transit":
      return "brand";
    case "delivered":
      return "warning";
    case "completed":
      return "success";
    default:
      return "danger";
  }
}
