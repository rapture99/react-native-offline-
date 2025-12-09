// import { drizzle } from "drizzle-orm/expo-sqlite";
// import * as SQLite from "expo-sqlite";

// // New API (SDK 51+). Returns SQLiteDatabase with *Async methods.
// export const sqlite = SQLite.openDatabaseAsync("app.db");
// export const db = drizzle(sqlite);

// src/db/index.ts
import { drizzle } from "drizzle-orm/expo-sqlite";
import { useSQLiteContext } from "expo-sqlite";
import React from "react";
import * as schema from "./schema";

export function useDb() {
    const sqlite = useSQLiteContext();
    return React.useMemo(() => drizzle(sqlite, { schema }), [sqlite]);
}

