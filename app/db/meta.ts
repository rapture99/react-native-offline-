// db/meta.ts
import * as SQLite from "expo-sqlite";
import { type SQLiteDatabase } from "expo-sqlite";

export async function ensureMeta(db: SQLiteDatabase) {
    await db.execAsync?.(`
    CREATE TABLE IF NOT EXISTS _meta (
      k TEXT PRIMARY KEY,
      v TEXT
    );
  `);
}

export async function metaGet(db: SQLiteDatabase, key: string): Promise<string | null> {
    const row = await db.getFirstAsync<{ v: string }>(`SELECT v FROM _meta WHERE k=?`, [key]);
    return row?.v ?? null;
}

export async function metaSet(db: SQLiteDatabase, key: string, value: string) {
    await db.runAsync(
        `INSERT INTO _meta(k,v) VALUES(?,?)
     ON CONFLICT(k) DO UPDATE SET v=excluded.v`,
        [key, value]
    );
}
