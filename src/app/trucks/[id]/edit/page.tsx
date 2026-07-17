import Link from "next/link";
import { db } from "@/lib/db";
import { TruckForm } from "@/app/trucks/truck-form";

export default async function EditTruckPage({ params }: { params: { id: string } }) {
  const truck = db.trucks.find((t) => t.id === params.id);
  if (!truck) {
    return <p className="text-center py-10">Truck not found</p>;
  }
  return <TruckForm truck={truck} action="update" />;
}