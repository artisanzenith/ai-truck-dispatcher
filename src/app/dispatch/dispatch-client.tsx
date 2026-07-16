"use client";

import { useState } from "react";
import { Card, CardBody } from "@/components/ui/card";
import { Badge, formatStatusLabel } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";
import type { Load, LoadStatus, Driver, Truck } from "@/lib/types";

const columns: LoadStatus[] = [
  "draft",
  "assigned",
  "picked_up",
  "in_transit",
  "delivered",
  "completed"
];

function driverName(id: string | undefined, drivers: Driver[]) {
  const d = drivers.find((x) => x.id === id);
  return d ? `${d.firstName} ${d.lastName}` : "Unassigned";
}
function truckUnit(id: string | undefined, trucks: Truck[]) {
  const t = trucks.find((x) => x.id === id);
  return t ? t.unitNumber : "—";
}

export default function DispatchBoardClient({
  loads: initialLoads,
  drivers,
  trucks
}: {
  loads: Load[];
  drivers: Driver[];
  trucks: Truck[];
}) {
  const [loads, setLoads] = useState<Load[]>(initialLoads);
  const [filter, setFilter] = useState<"all" | "unassigned">("all");

  const move = (id: string, dir: 1 | -1) => {
    setLoads((prev) =>
      prev.map((l) => {
        if (l.id !== id) return l;
        const idx = columns.indexOf(l.status);
        const next = columns[Math.min(columns.length - 1, Math.max(0, idx + dir))];
        return { ...l, status: next };
      })
    );
  };

  const visible = loads.filter((l) =>
    filter === "unassigned" ? !l.driverId : true
  );

  return (
    <div className="flex h-full flex-col">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            Dispatch Board
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Move loads forward with the arrows. Assign drivers, trucks, and
            trailers per load.
          </p>
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as typeof filter)}
          className="h-9 rounded-lg border border-surface-border bg-surface px-3 text-sm"
        >
          <option value="all">All loads</option>
          <option value="unassigned">Unassigned only</option>
        </select>
      </div>

      <div className="grid flex-1 grid-cols-2 gap-4 overflow-auto lg:grid-cols-3 xl:grid-cols-6">
        {columns.map((col) => {
          const colLoads = visible.filter((l) => l.status === col);
          return (
            <div key={col} className="flex flex-col">
              <div className="mb-2 flex items-center justify-between rounded-lg bg-surface px-3 py-2 shadow-sm">
                <span className="text-xs font-semibold uppercase text-slate-600">
                  {formatStatusLabel(col)}
                </span>
                <Badge variant="default">{colLoads.length}</Badge>
              </div>
              <div className="space-y-2">
                {colLoads.map((l) => (
                  <Card key={l.id}>
                    <CardBody className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-slate-900">
                          {l.referenceNumber}
                        </span>
                        <span className="text-xs font-medium text-emerald-600">
                          {formatCurrency(l.rate)}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">{l.commodity}</p>
                      <div className="rounded-lg bg-surface-muted p-2 text-xs">
                        <p className="text-slate-600">
                          Driver: {driverName(l.driverId, drivers)}
                        </p>
                        <p className="mt-0.5 text-slate-600">
                          Unit: {truckUnit(l.truckId, trucks)}
                        </p>
                      </div>
                      <div className="flex gap-1">
                        <button
                          onClick={() => move(l.id, -1)}
                          disabled={columns.indexOf(l.status) === 0}
                          className="flex-1 rounded-md border border-surface-border py-1 text-xs text-slate-600 hover:bg-surface-muted disabled:opacity-30"
                        >
                          Back
                        </button>
                        <button
                          onClick={() => move(l.id, 1)}
                          disabled={
                            columns.indexOf(l.status) === columns.length - 1
                          }
                          className="flex-1 rounded-md border border-surface-border py-1 text-xs text-slate-600 hover:bg-surface-muted disabled:opacity-30"
                        >
                          Next
                        </button>
                      </div>
                    </CardBody>
                  </Card>
                ))}
                {colLoads.length === 0 && (
                  <p className="px-1 text-xs text-slate-400">No loads</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
