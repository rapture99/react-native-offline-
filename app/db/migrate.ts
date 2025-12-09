// db/migrate.ts

import { MIGRATIONS } from '@/drizzle/migrations';
import { SQLiteDatabase } from 'expo-sqlite';
const MIGRATION_TABLE = "_drizzle_migrations";

function splitStatements(sql: string): string[] {
    return sql.split(";").map(s => s.trim()).filter(Boolean).map(s => s + ";");
}

export async function runMigrations(db: SQLiteDatabase) {

    await db.execAsync("PRAGMA foreign_keys=ON;");
    await db.execAsync(`
      
    CREATE TABLE IF NOT EXISTS ${MIGRATION_TABLE} (
      id TEXT PRIMARY KEY,
      applied_at INTEGER NOT NULL
    );
  `);

    const rows = await db.getAllAsync<{ id: string }>(`SELECT id FROM ${MIGRATION_TABLE};`);
    const applied = new Set(rows.map(r => r.id));

    for (const m of MIGRATIONS) {
        if (applied.has(m.id)) continue;
        await db.withTransactionAsync(async () => {
            for (const stmt of splitStatements(m.sql)) {
                try { await db.execAsync(stmt); }
                catch (e) {
                    console.log(`[migration ${m.id}] failed SQL:\n${stmt}`);
                    throw e;
                }
            }
            await db.runAsync(
                `INSERT INTO ${MIGRATION_TABLE} (id, applied_at) VALUES (?, strftime('%s','now'))`,
                [m.id]
            );
        });
    }
}
