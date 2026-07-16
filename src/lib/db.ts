import { getDb, saveDb, dataDir } from "./db/store";
import type {
  AIInsight,
  AppNotification,
  Broker,
  Company,
  Customer,
  Driver,
  DocumentRecord,
  Invoice,
  Load,
  Settlement,
  Trailer,
  Trip,
  Truck,
  User
} from "./types";

export interface DatabaseShape {
  company: Company;
  users: User[];
  drivers: Driver[];
  trucks: Truck[];
  trailers: Trailer[];
  brokers: Broker[];
  customers: Customer[];
  loads: Load[];
  trips: Trip[];
  documents: DocumentRecord[];
  invoices: Invoice[];
  settlements: Settlement[];
  notifications: AppNotification[];
  insights: AIInsight[];
}

// Live, in-memory database object (synchronous reads; persisted on saveDb()).
export const db: DatabaseShape = getDb() as DatabaseShape;

export { saveDb, dataDir };

export function nextId(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

type Collection =
  | "users"
  | "drivers"
  | "trucks"
  | "trailers"
  | "brokers"
  | "customers"
  | "loads"
  | "trips"
  | "documents"
  | "invoices"
  | "settlements"
  | "notifications"
  | "insights";

export const repo = {
  async create<C extends Collection, T extends DatabaseShape[C][number]>(
    collection: C,
    record: T
  ): Promise<T> {
    (db[collection] as T[]).push(record);
    saveDb();
    return record;
  },
  async update<C extends Collection, T extends DatabaseShape[C][number]>(
    collection: C,
    id: string,
    patch: Partial<T>
  ): Promise<T | undefined> {
    const list = db[collection] as T[];
    const idx = list.findIndex((r) => (r as { id: string }).id === id);
    if (idx === -1) return undefined;
    list[idx] = { ...list[idx], ...patch };
    saveDb();
    return list[idx];
  },
  async remove<C extends Collection>(
    collection: C,
    id: string
  ): Promise<boolean> {
    const list = db[collection] as { id: string }[];
    const before = list.length;
    const filtered = list.filter((r) => r.id !== id);
    (db[collection] as unknown) = filtered;
    saveDb();
    return filtered.length < before;
  }
};
