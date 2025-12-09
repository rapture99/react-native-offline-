import { useUser } from "@/contexts/UserContext";
import { syncAfterLoginCore } from "@/services/syncCore";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import * as FileSystem from "expo-file-system";
import * as SQLite from "expo-sqlite";
import { useSQLiteContext } from "expo-sqlite";
import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { ActivityIndicator, Snackbar, Text } from "react-native-paper";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "react-native-responsive-screen";
import { ensureTables } from "../sync/DemoSync";
import InspectionList from "./InspectionList";
const MainDashboard = () => {
    const [loading, setLoading] = useState(false);
    const [snackbarVisible, setSnackbarVisible] = useState(false);
    const [snackbarText, setSnackbarText] = useState<string>("");
    const sqlite = useSQLiteContext()
    const { user } = useUser();
    const Tab = createBottomTabNavigator();

    useEffect(() => {
        // hardResetDatabase()
        if (!user?.vesselId || !user?.userId) return;
        syncAfterLogin(user.vesselId, user.userId);
    }, [user?.vesselId, user?.userId]);


    const syncAfterLogin = async (vesselId: any, userId: number) => {
        try {
            setLoading(true);
            const res = await syncAfterLoginCore({ sqlite, vesselId, userId });
            if (res.ok) {
                setSnackbarText(`Data has been synchronized successfully`);
            } else {
                //   setSnackbarText(res);
                console.log('res.error', res);
            }
            setSnackbarVisible(true);
        } catch (err: any) {
            setSnackbarText(err?.message || "Failed to synchronize data, Please restart the application.");
            console.log('err', err);

            setSnackbarVisible(true);
        } finally {
            setLoading(false);
        }
    }
    async function hardResetDatabase() {
        const dbFile = `${FileSystem.documentDirectory}SQLite/app.db`;
        console.log('dbFile', dbFile);

        // Delete DB file if exists
        const info = await FileSystem.getInfoAsync(dbFile);
        if (info.exists) {
            await FileSystem.deleteAsync(dbFile, { idempotent: true });
            console.log("⚠️ Old DB file deleted");
        }

        // Reopen DB and re-create tables
        const db = SQLite.openDatabaseSync("app.db");
        await ensureTables(false, db);

        console.log("✅ Database hard reset complete");
    }
    // const syncNow = async (db = useSQLiteContext(), vesselId: number, userId: number) => {
    //     try {
    //         await pushPendingChanges(db);
    //         const inspData: any = await syncFromApi(vesselId, userId);
    //         if (Array.isArray(inspData)) {
    //             for (const insp of inspData) {
    //                 await syncSingleVesselFromServer(insp.data);
    //             }
    //         } else {
    //             await syncSingleVesselFromServer(inspData.data);
    //         }
    //     } catch (e) {
    //         console.error("syncNow failed:", e);
    //     }
    // }

    if (!user) return <View style={{ flex: 1 }}><Text>Loading…</Text></View>;
    return (
        <View style={styles.container}>
            <InspectionList />
            {/* <Tab.Navigator
                tabBar={(props) => <TabBar {...props} />}
                screenOptions={({ route }) => ({
                    headerShown: false,
                    animationEnabled: false,
                    tabBarIcon: ({ color, size }) => {
                        switch (route.name) {
                            case "Dashboard":
                                return <MaterialIcons name="dashboard" size={size} color={color} />;
                            case "Inspections":
                                return <MaterialIcons name="list-alt" size={size} color={color} />;
                            default:
                                return <MaterialIcons name="dashboard" size={size} color={color} />;
                        }
                    },
                })}
            >
                <Tab.Screen
                    name="Dashboard"
                    component={DashboardGraph}
                    options={{
                        transitionSpec: {
                            animation: "timing",
                            config: { duration: 150, easing: Easing.inOut(Easing.ease) },
                        },
                    }}
                />
                <Tab.Screen
                    name="Inspections"
                    component={InspectionList}
                    options={{
                        transitionSpec: {
                            animation: "timing",
                            config: { duration: 150, easing: Easing.inOut(Easing.ease) },
                        },
                    }}
                />
            </Tab.Navigator> */}
            {loading ?? (
                <View style={styles.loadingOverlay} pointerEvents="none">
                    <ActivityIndicator animating size="large" />
                </View>
            )}

            {/* ➕ NEW: Snackbar for success/error messages */}
            <Snackbar
                visible={snackbarVisible}
                onDismiss={() => setSnackbarVisible(false)}
                duration={3500}
                action={{ label: "Close", onPress: () => setSnackbarVisible(false) }}
            >
                {snackbarText}
            </Snackbar>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: wp("100%"),
        height: hp("85%"),
        borderRadius: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,

    },
    // overlay stays above tabs but blocks no touches (pointerEvents=none on parent)
    loadingOverlay: {
        position: "absolute",
        inset: 0 as unknown as number, // RN accepts top/left/right/bottom: 0; this is a TS helper
        flex: 1,
        justifyContent: "center",
        backgroundColor: "rgba(255,255,255,0.35)",
    },
});

export default MainDashboard;

