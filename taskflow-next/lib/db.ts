import fs from "fs";
import path from "path";

export type Project = {
  id: string;
  name: string;
  color: string;
};

type Database = {
  projects: Project[];
};

const DB_PATH = path.join(process.cwd(), "db.json");

export function readDB(): Database {
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  return JSON.parse(raw) as Database;
}

export function writeDB(data: Database) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}