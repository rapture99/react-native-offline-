import * as schema from "@/app/db/schema";
import { drizzle } from "drizzle-orm/expo-sqlite";
import { useSQLiteContext } from "expo-sqlite";
import React, { useEffect, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

type TableData = {
    name: string;
    rows: any[];
    expanded: boolean;
};

const DrizzleDbViewer = () => {
    const [tables, setTables] = useState<TableData[]>([]);
    const sqlite = useSQLiteContext()
    useEffect(() => {
        const fetchTables = async () => {
            const drizzleDb = drizzle(sqlite, { schema });
            const tableNames = Object.keys(schema) as Array<keyof typeof schema>;
            const tablesData: TableData[] = [];

            for (const t of tableNames) {
                try {
                    // Cast schema[t] to 'any' so TypeScript stops complaining
                    const rows = await drizzleDb.select().from(schema[t] as any);
                    tablesData.push({ name: t, rows, expanded: false });
                } catch (err) {
                    console.error(`Error reading table ${t}:`, err);
                    tablesData.push({ name: t, rows: [], expanded: false });
                }
            }

            setTables(tablesData);
        };

        fetchTables();
    }, [sqlite]);

    const toggleExpand = (index: number) => {
        setTables((prev) =>
            prev.map((t, i) => (i === index ? { ...t, expanded: !t.expanded } : t))
        );
    };

    return (
        <ScrollView style={{ flex: 1, padding: 16 }}>
            {tables.map((table, idx) => (
                <View key={table.name} style={{ marginBottom: 16 }}>
                    <TouchableOpacity onPress={() => toggleExpand(idx)}>
                        <Text style={{ fontWeight: "bold", fontSize: 18 }}>{table.name}</Text>
                    </TouchableOpacity>
                    {table.expanded &&
                        table.rows.map((row, i) => (
                            <View
                                key={i}
                                style={{
                                    borderWidth: 1,
                                    borderColor: "#ccc",
                                    padding: 8,
                                    marginTop: 4,
                                    borderRadius: 4,
                                }}
                            >
                                {Object.entries(row).map(([k, v]) => (
                                    <Text key={k}>
                                        {k}: {JSON.stringify(v)}
                                    </Text>
                                ))}
                            </View>
                        ))}
                </View>
            ))}
        </ScrollView>
    );
};

export default DrizzleDbViewer;
