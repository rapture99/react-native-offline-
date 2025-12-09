//import { fetchRectificationDataByQuestionLocal } from '@/db/inspections.repo';
import { useOnlineStatus } from '@/app/net/useOnlineStatus';
import { fetchRectificationDataByQuestion } from '@/services/SireService';
import { Entypo } from '@expo/vector-icons';
import * as Sentry from '@sentry/react-native';
import { useQuery } from '@tanstack/react-query';
import React, { useEffect, useMemo, useState } from 'react';
import { Image, SafeAreaView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ActivityIndicator, Button, Card, Chip, Divider, List, Modal, Portal, Snackbar, Text } from 'react-native-paper';
import RectificationForm from './RectificationForm';
interface RectificationQuestionProps {
    q: string;
    no: string;
    inspectionId: string;
}

const RectificationQuestions = ({ q,
    no,
    inspectionId }: RectificationQuestionProps) => {

    const [selectedObservation, setSelectedObservation] = useState<any | null>(null);
    const [fullscreenImage, setFullscreenImage] = useState<boolean | null>(null);
    const [snackbarVisible, setSnackbarVisible] = useState(false);
    const [snackbarMsg, setSnackbarMsg] = useState("");

    const online = useOnlineStatus();
    const isOnline = Boolean(online?.isConnected && online?.isInternetReachable && online?.isBackendReachable
    )
    // const sqlite = useSQLiteContext();
    const safeInspectionId = Number(inspectionId); // ensure number
    const safeQNo = String(no ?? "").trim();
    const {
        data,
        isLoading,
        error,
        isError,
        refetch,
    } = useQuery({
        queryKey: ['rectificationData', safeQNo, safeInspectionId, isOnline],
        enabled: safeQNo.length > 0 && Number.isFinite(safeInspectionId) && safeInspectionId > 0,
        networkMode: 'always',
        retry: 2,
        staleTime: 60_000,
        refetchOnWindowFocus: false,
        refetchOnReconnect: true,
        queryFn: async () => {
            if (!safeQNo || !safeInspectionId) {
                throw new Error('Missing questionNo / inspectionId');
            }

            //  if (isOnline) {
            const res = await fetchRectificationDataByQuestion(safeQNo, safeInspectionId);
            if (!res || res.success === false || !res.data) {
                console.log('[rectification:online] bad response:', res);
                setSnackbarMsg(res.message || "Something went wrong");
                setSnackbarVisible(true);
                Sentry.logger.error('error', res.error)
                throw new Error(res?.message || 'Failed to fetch rectification data (online)');
            }
            return res.data;
            // } else {
            //     const res = await fetchRectificationDataByQuestionLocal({
            //         questionNo: safeQNo,
            //         inspectionId: safeInspectionId,
            //         sqlite
            //     });
            //     if (!res || res.success === false || !res.data) {
            //         console.log('[rectification:offline] bad response:');
            //         throw new Error(res?.message || 'Failed to fetch rectification data (offline)');
            //     }
            //     return res.data;
            // }
        },

    });

    useEffect(() => {
        // When online status changes, try refetch
        if (safeQNo && safeInspectionId > 0) {
            refetch();
        }
    }, [isOnline, safeQNo, safeInspectionId, refetch]);


    const mainSections = useMemo(() => {
        const d = data ?? {};
        const sections = [
            { title: 'Hardware', key: 'hardware', data: d.hardwareObservationArray || [] },
            { title: 'Process', key: 'process', data: d.processObservationArray || [] },
            { title: 'Human', key: 'human', data: d.humanObservationArray || [] },
            { title: 'Photograph', key: 'photo', data: d.photographArray || [] },
        ];
        return sections.filter(s => s.data.length > 0);
    }, [data]);


    const formattedDate = (timestamp: Date) =>
        new Date(timestamp).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: '2-digit',
        });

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
        <SafeAreaView style={styles.flex}>
            <View style={styles.headerWrap}>
                <View style={styles.metaBox}>
                    <Text>
                        Chapter {no.split('.')[0]} {'>'} Section {no.split('.')[1]} {'>'} Question {no.split('.')[2]}
                    </Text>
                    <Text variant="titleMedium" style={styles.qText}>Q.{q}</Text>
                </View>
                <Divider />
            </View>

            {selectedObservation ? (
                <View style={{ flex: 1 }}>
                    <RectificationForm
                        observation={{ ...selectedObservation, questionNo: no }}
                        setSelectedObservation={setSelectedObservation}
                    />
                </View>
            ) : (
                <List.AccordionGroup>
                    {mainSections.map((section, idx) => (
                        <Card key={`section-${idx}`} style={styles.sectionCard} mode="outlined">
                            <List.Accordion
                                id={`section-${idx}`}
                                title={<Text variant="titleSmall" style={{ color: '#3194A0' }}>{section.title}</Text>}
                                right={props => (
                                    <Entypo
                                        name={props?.isExpanded ? 'chevron-small-down' : 'chevron-small-right'}
                                        size={22}
                                        //color={theme.colors.onSurfaceVariant}
                                        style={{ alignSelf: 'center' }}
                                    />
                                )}
                            >
                                <View style={styles.sectionContent}>
                                    {section.data.map((item: any, i: any) => (
                                        <View key={i} style={styles.itemBlock}>
                                            <Text variant="titleSmall" style={styles.semibold}>
                                                {item.selectedRank || item.selectedOption || 'No Option'}
                                            </Text>
                                            <Text variant="bodyMedium">
                                                {item.selectedConcern || item.PIFOptions}
                                            </Text>
                                            <Text variant="bodyMedium" style={{ color: '#3194A0' }}>
                                                Remarks: {item.Remark || item.comment}
                                            </Text>

                                            <View style={styles.itemFooterRow}>
                                                <View style={styles.row}>
                                                    <Chip compact style={styles.statusChip} textStyle={styles.statusChipText}>
                                                        Status: {item.observationValue}
                                                    </Chip>
                                                    <View style={styles.completedBox}>
                                                        <Text variant="bodySmall">
                                                            Completed On: {formattedDate(item.createdAt)}
                                                        </Text>
                                                    </View>
                                                </View>

                                                <Button
                                                    mode="outlined"
                                                    onPress={() => setSelectedObservation({ ...item, observationType: section.key } as any)}
                                                >
                                                    View
                                                </Button>
                                            </View>
                                        </View>
                                    ))}
                                </View>
                            </List.Accordion>
                        </Card>
                    ))}
                </List.AccordionGroup>
            )}
            <Snackbar
                visible={snackbarVisible}
                onDismiss={() => setSnackbarVisible(false)}
                duration={3000}
                action={{
                    label: "Close",
                    onPress: () => (setSnackbarVisible(false), refetch()),
                }}
            >
                {snackbarMsg}
            </Snackbar>
            <Portal>
                <Modal
                    visible={!!fullscreenImage}
                    onDismiss={() => setFullscreenImage(false)}
                    contentContainerStyle={styles.modalContent}
                >
                    <TouchableOpacity
                        activeOpacity={1}
                        onPress={() => setFullscreenImage(false)}
                        style={styles.modalTapArea}
                    >
                        <Image
                            source={require('@/assets/images/favicon.png')}
                            style={styles.fullImage}
                            resizeMode="contain"
                        />
                    </TouchableOpacity>
                </Modal>
            </Portal>
        </SafeAreaView >
    )
}
const styles = StyleSheet.create({
    flex: { flex: 1, margin: 20, elevation: 2, padding: 10 },
    headerWrap: { paddingHorizontal: 12, paddingTop: 8, },
    metaBox: { gap: 6, paddingVertical: 8 },
    qText: { marginTop: 2 },

    detailCard: { width: '90%', marginLeft: '5%', marginTop: 16 },
    col: { width: '100%', gap: 8 },

    imageScroller: { marginTop: 10 },
    rowGap: { flexDirection: 'row', gap: 12 },
    thumbWrap: { borderRadius: 12, overflow: 'hidden' },
    thumb: { width: 120, height: 120, borderRadius: 12 },

    sectionCard: { width: '90%', alignSelf: 'center', marginTop: 12 },
    sectionContent: { paddingHorizontal: 12, paddingBottom: 12, gap: 12 },
    itemBlock: { gap: 6 },

    semibold: { fontWeight: '600' },

    itemFooterRow: {
        marginTop: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    row: { flexDirection: 'row', alignItems: 'center', gap: 8 },

    statusChip: { borderRadius: 10 },
    statusChipText: { fontWeight: '600' },
    completedBox: { paddingVertical: 4 },

    modalContent: {
        backgroundColor: 'rgba(0,0,0,0.9)',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 0,
        marginHorizontal: 0,
        height: '100%',
    },
    modalTapArea: { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' },
    fullImage: { width: '90%', height: '85%' },
});
export default RectificationQuestions