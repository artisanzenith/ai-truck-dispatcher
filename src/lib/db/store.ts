import fs from "fs";
import path from "path";
import type { Database } from "./types";
import { seedDatabase } from "./seed";

const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.join(process.cwd(), "data");

const DB_FILE = path.join(DATA_DIR, "db.json");

interface StoreState {
  db: Database;
  loaded: boolean;
}

// Persist the store across Next.js HMR reloads in development.
const globalForStore = globalThis as unknown as {
  __dispatchStore?: StoreState;
};

function ensureLoaded(): StoreState {
  if (globalForStore.__dispatchStore?.loaded) {
    return globalForStore.__dispatchStore;
  }

  let db: Database;
  try {
    const raw = fs.readFileSync(DB_FILE, "utf-8");
    db = JSON.parse(raw) as Database;
  } catch {
    db = seedDatabase();
    writeAtomic(db);
  }

  const state: StoreState = { db, loaded: true };
  globalForStore.__dispatchStore = state;
  return state;
}

function writeAtomic(db: Database): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2), "utf-8");
  fs.renameSync(tmp, DB_FILE);
}

export function getDb(): Database {
  return ensureLoaded().db;
}

export function saveDb(): void {
  writeAtomic(ensureLoaded().db);
}

export function dataDir(): string {
  return DATA_DIR;
}
