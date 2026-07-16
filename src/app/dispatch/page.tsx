import { AppShell } from "@/components/app-shell";
import { db } from "@/lib/db";
import DispatchBoardClient from "./dispatch-client";

export default function DispatchPage() {
  return (
    <AppShell>
      <DispatchBoardClient
        loads={db.loads}
        drivers={db.drivers}
        trucks={db.trucks}
      />
    </AppShell>
  );
}
