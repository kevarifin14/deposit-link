import { readFileSync, writeFileSync, existsSync } from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "deposits.json");

export interface StoredDeposit {
  id: string;
  name: string;
  wallet: string;
  token: string;
  chain: string;
  createdAt: string;
}

export function getDeposits(): StoredDeposit[] {
  if (!existsSync(DATA_FILE)) {
    return [];
  }
  try {
    const raw = readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveDeposit(deposit: StoredDeposit) {
  const deposits = getDeposits();
  deposits.unshift(deposit);
  writeFileSync(DATA_FILE, JSON.stringify(deposits, null, 2));
}
