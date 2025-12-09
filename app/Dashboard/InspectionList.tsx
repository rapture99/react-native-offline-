// import { useUser } from "@/contexts/UserContext";
// import { useQuery } from "@tanstack/react-query";
// import { useSQLiteContext } from "expo-sqlite";
// import React, { useEffect, useState } from "react";
// import { SafeAreaView, View } from "react-native";
// import { ActivityIndicator, Button, Text } from "react-native-paper";
// import { getInspectionsLocalByVessel } from "../db/inspections.repo";
// import TabsAdvancedBackground from "./TabsAdvancedBackground";

// const InspectionList = () => {
//     const [piqInspections, setPiqInspections] = useState<any>([]);
//     const [sireInspections, setSireInspections] = useState<any>([]);
//     const db = useSQLiteContext();
//     const { user } = useUser();

//     const {
//         data: queryData,
//         error,
//         isError,
//         isLoading,
//         isFetching,
//         refetch,
//     } = useQuery({
//         queryKey: ["inspectionData", user?.vesselId],
//         enabled: !!user?.vesselId, // must be truthy for query to run
//         networkMode: "always",
//         staleTime: 60_000,
//         retry: 3,
//         queryFn: async () => {
//             const vesselId = Number(user?.vesselId)
//             if (!vesselId) throw new Error("vesselId is required");
//             const res = await getInspectionsLocalByVessel(vesselId, db);
//             if (!res?.success) {

//                 throw new Error(res.error);
//             }

//             return { 'sireInspections': res.data.sireInspections, 'piqInspections': res.data.piqInspections }
//         },
//     });

//     useEffect(() => {
//         if (queryData) {
//             setSireInspections(queryData.sireInspections);
//             setPiqInspections(queryData.piqInspections);
//         }
//     }, [queryData]);

//     if (isLoading) {
//         return (
//             <SafeAreaView style={{ flex: 1, justifyContent: "center", alignItems: 'center' }}>
//                 <ActivityIndicator size='large' color="#3194A0" />
//                 <Text>Loading observations...</Text>
//             </SafeAreaView>
//         );
//     }

//     if (isError) {
//         return (
//             <SafeAreaView style={{ flex: 1, justifyContent: "center" }}>
//                 <Text style={{ color: "red" }}> {error?.message}</Text>
//                 <Button style={{ marginTop: 4 }} onPress={() => refetch()}>Retry</Button>
//             </SafeAreaView>
//         );
//     }

//     if (!user) return <View style={{ flex: 1, justifyContent: 'flex-start', flexDirection: 'column' }}>
//         <ActivityIndicator />
//         <Text>Loading…</Text>
//     </View>;

//     return (
//         <View style={{ flex: 1, justifyContent: 'flex-start', flexDirection: 'column' }}>
//             <TabsAdvancedBackground sireInspections={sireInspections} piqInspections={piqInspections} isLoading={isLoading} isFetching={isFetching} isError={isError} refetch={refetch} error={error} />
//         </View>
//     );
// };
// export default InspectionList;


import { useUser } from "@/contexts/UserContext";
import { useQuery } from "@tanstack/react-query";
import { useSQLiteContext } from "expo-sqlite";
import React from "react";
import { SafeAreaView, View } from "react-native";
import { ActivityIndicator, Button, Text } from "react-native-paper";
import { getInspectionsLocalByVessel } from "../db/inspections.repo";
import TabsAdvancedBackground from "./TabsAdvancedBackground";

export default function InspectionList() {
    const db = useSQLiteContext();
    const { user } = useUser();

    // guard: both db and vesselId must be ready before the query runs
    const vesselId = Number(user?.vesselId) || 0;
    const enabled = Boolean(db && vesselId);

    const {
        data,
        error,
        isError,
        isLoading,
        isFetching,
        refetch,
    } = useQuery({
        queryKey: ["inspectionData", vesselId],
        enabled,                    // <-- don’t run until we have what we need
        networkMode: "always",
        staleTime: 60_000,
        retry: 3,
        // Give the UI a stable shape immediately
        placeholderData: { sireInspections: [], piqInspections: [] },
        queryFn: async () => {
            if (!vesselId) throw new Error("vesselId is required");
            const res = await getInspectionsLocalByVessel(vesselId, db);
            if (!res?.success) {
                const msg =
                    typeof res?.error === "string"
                        ? res.error
                        : (res?.error?.message ?? "Failed to load inspections");
                throw new Error(msg);
            }
            return res.data; // { sireInspections, piqInspections }
        },
        // Ensure we always pass arrays down (never undefined)
        select: (data) => ({
            sireInspections: data?.sireInspections ?? [],
            piqInspections: data?.piqInspections ?? [],
        }),
        // prevents flicker on key changes
    });

    // ---- Early returns (kept, but safer) ----
    if (!user || !enabled) {
        return (
            <SafeAreaView style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size="large" color="#3194A0" />
                <Text>Preparing…</Text>
            </SafeAreaView>
        );
    }

    if (isLoading && !isFetching) {
        return (
            <SafeAreaView style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size="large" color="#3194A0" />
                <Text>Loading inspections…</Text>
            </SafeAreaView>
        );
    }

    if (isError) {
        return (
            <SafeAreaView style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <Text style={{ color: "red", marginBottom: 8 }}>
                    {(error as any)?.message ?? "Something went wrong"}
                </Text>
                <Button mode="contained" onPress={() => refetch}>Retry</Button>
            </SafeAreaView>
        );
    }

    // ---- Success ----
    return (
        <View style={{ flex: 1 }}>
            <TabsAdvancedBackground
                sireInspections={data?.sireInspections ?? []}
                piqInspections={data?.piqInspections ?? []}
                isLoading={isLoading}
                isFetching={isFetching}
                isError={!!isError}
                refetch={refetch}
                error={error}
            />
        </View>
    );
}
