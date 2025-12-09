import { useInspection } from '@/contexts/InspectionContext';
import { useUser } from '@/contexts/UserContext';
//import { getObservationForInspectionOffline } from '@/db/inspections.repo';
import { useOnlineStatus } from '@/app/net/useOnlineStatus';
import { getObservationForInspection } from '@/services/SireService';
import * as Sentry from '@sentry/react-native';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { router, useFocusEffect } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Button, Card, Divider, ProgressBar, Text } from 'react-native-paper';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { SafeAreaView } from 'react-native-safe-area-context';
const VesselObservation = () => {
    const [sortedQuestions, setSortedQuestions] = useState<any[]>([]);
    const { currentInspection } = useInspection();
    const { user, saveUser } = useUser();
    const queryClient = useQueryClient();
    const online = useOnlineStatus();
    const isOnline = Boolean(
        online?.isConnected && online?.isInternetReachable && online?.isBackendReachable
    )
    const inspectionId = currentInspection?.inspectionId ?? currentInspection?.inspection_id ?? null;
    const {
        data,
        isLoading,
        error,
        isError,
        refetch,
    } = useQuery({
        queryKey: ["InspectionObservation", user?.companyId, user?.checklistId, inspectionId],
        enabled: Boolean(user?.companyId && user?.checklistId && inspectionId),
        networkMode: "always",
        retry: online ? 2 : 0,
        staleTime: 60_000,
        queryFn: async () => {
            // OFFLINE → read from SQLite via your offline helper
            // if (!isOnline) {
            //     if (!inspectionId) throw new Error("inspectionId off is required");
            //     const offlineRows = await getObservationForInspectionOffline({
            //         inspectionId: inspectionId,
            //         checklistId: user!.checklistId,
            //         companyId: user!.companyId,
            //     });
            //     return offlineRows; // ✅ RETURN!
            // }
            //   else {
            if (!inspectionId) throw new Error("inspectionId onn is required");
            // ONLINE → try API first
            try {
                const res = await getObservationForInspection({
                    inspectionId: inspectionId,
                    checklistId: user!.checklistId,
                    companyId: user!.companyId,
                });
                if (!res?.success) {
                    Sentry.logger.error('error', res.error)
                    throw new Error(res?.message || "Failed to fetch");

                }
                return res.data;
            } catch (e) {
                // Fallback to offline if API fails
                // const offlineRows = await getObservationForInspectionOffline({
                //     inspectionId: inspectionId,
                //     checklistId: user!.checklistId,
                //     companyId: user!.companyId,
                // });
                // return offlineRows;
            }
            // }
        },
    });

    useFocusEffect(
        useCallback(() => {
            if (user) {
                queryClient.invalidateQueries({
                    queryKey: ["InspectionObservation", user.companyId, user.checklistId],
                });
                refetch();
            }
        }, [user])
    );

    useEffect(() => {
        if (data) {
            setSortedQuestions(data);
        }
    }, [data]);

    const handleViewDashboard = (item: any) => {
        router.push({
            pathname: "/Rectification/VesselRectification",
            params: {
                Question:
                    item.Question || item.questionDescription,
                "Question No": item.questionNo,
                inspectionId: inspectionId,
            },
        })
    };

    if (isLoading) {
        return (
            <SafeAreaView style={{ flex: 1, justifyContent: "center" }}>
                <ActivityIndicator size="large" color="#3194A0" />
                <Text>Loading observations...</Text>
            </SafeAreaView>
        );
    }

    if (isError) {
        return (
            <SafeAreaView style={{ flex: 1, justifyContent: "center" }}>
                <Text style={{ color: "red" }}> {error?.message}</Text>
                <Button style={{ marginTop: 4 }} onPress={() => refetch()}>Retry</Button>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.safe}>
            <View style={styles.container}>
                {/* Header Card */}
                <Card elevation={2} style={styles.headerCard}>
                    <Card.Content>
                        <Text variant="titleMedium">{inspectionId}</Text>
                        <View style={styles.progressWrap}>
                            <ProgressBar progress={0.5} color='#3194a0' />
                        </View>
                        <Text variant="bodyMedium">Total Observation: {0}</Text>
                    </Card.Content>
                </Card>

                {/* Data List or No Observation */}
                {sortedQuestions.length > 0 ? (
                    <FlatList
                        data={sortedQuestions}
                        keyExtractor={(item, index) => `${item.chapter}-${index}`}
                        ItemSeparatorComponent={() => <Divider style={styles.listDivider} />}
                        renderItem={({ item, index }) => {
                            // Skip repeated chapters like in your original code
                            if (
                                index > 0 &&
                                item.chapter === sortedQuestions[index - 1].chapter
                            ) {
                                return null;
                            }

                            return (
                                <Card elevation={1} style={styles.itemCard}>
                                    <Card.Content>
                                        <View style={styles.row}>
                                            <View style={[styles.col, styles.colNarrow]}>
                                                <Text variant="titleSmall">{item.questionNo}</Text>
                                            </View>

                                            <View style={[styles.col, styles.colWide]}>
                                                <Text variant="bodyMedium">{item.questionDescription}</Text>
                                            </View>

                                            <View style={[styles.col, styles.colNarrow, { alignItems: 'center' }]}>
                                                <Button mode="contained" onPress={() => handleViewDashboard(item)} style={{ backgroundColor: '#3194a0' }} labelStyle={{ fontSize: wp(2) }}>
                                                    View
                                                </Button>
                                            </View>
                                        </View>
                                    </Card.Content>
                                </Card>
                            );
                        }}
                        contentContainerStyle={styles.listContent}
                    />
                ) : (
                    <Card elevation={1} style={styles.emptyCard}>
                        <Card.Content style={styles.center}>
                            <Text variant="bodyLarge">
                                {/* style={{ color: theme.colors.onSurfaceDisabled }}  */}
                                No observation found
                            </Text>
                        </Card.Content>
                    </Card>
                )}
            </View>
        </SafeAreaView>
    )
}
const styles = StyleSheet.create({
    safe: { flex: 1 },
    container: { flex: 1, paddingBottom: 10 }, // matches your mb={10}
    headerCard: { marginHorizontal: wp(4), marginTop: hp(1) },
    progressWrap: { marginTop: hp(1) },
    listContent: { paddingHorizontal: wp(2), paddingVertical: 8 },
    itemCard: { marginVertical: hp(2), marginHorizontal: wp(2) },
    listDivider: { height: hp(8), backgroundColor: 'transparent' },

    row: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'space-evenly',
        width: '100%',
        gap: 8,
    },
    col: { padding: 0 },
    colNarrow: { flexBasis: '15%', alignItems: 'center' },
    colWide: { flexBasis: '70%', flexGrow: 1, flexShrink: 1 },
    center: { justifyContent: 'center', alignItems: 'center' },

    emptyCard: { marginHorizontal: 16, marginVertical: 8, paddingVertical: 12 },
});
export default VesselObservation