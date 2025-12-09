import { getInspectionDataBySelectedInspectionIdLocal, storeUserProgressLocally } from '@/app/db/inspections.repo'; //getrows
import { useOnlineStatus } from '@/app/net/useOnlineStatus';
import Chat from '@/components/Chat';
import TabBar from '@/components/TabBar';
import { useDrawer } from '@/contexts/DrawerContext';
import { useInspection } from '@/contexts/InspectionContext';
import { useInspectionForm } from '@/contexts/InspectionFormContext';
import { useQuestions } from '@/contexts/SortedQuestionsContext';
import { useUser } from '@/contexts/UserContext';
import { saveProgress } from '@/services/SireService';
import { FontAwesome, Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useQuery } from '@tanstack/react-query';
import * as FileSystem from "expo-file-system";
import { router } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import React, { useEffect, useMemo, useState } from 'react';
import { DrawerLayoutAndroid, KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Button, Chip, Dialog, Icon, Portal, Snackbar, Text } from 'react-native-paper';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import ActionButton from './ActionButton';
import InspectionGuidance from './InspectionGuidance';
import InspectionOperator from './InspectionOperator';
import InspectionPractical from './InspectionPractical';
import InspectionResponses from './InspectionResponses';
import ObservationDrawer from './ObservationDrawer';
import Sidebar from './Sidebar';

type ApiFn = (formData: FormData) => Promise<any>;
type LocalFn<T> = (payload: T, sqlite: any) => Promise<any>;

interface SaveSmartArgs<T> {
    isOnline: boolean;
    formData: FormData;   // what your API expects
    offlinePayload: T;    // what your local function expects
    apiSave: ApiFn;       // e.g. saveProgress
    localSave: LocalFn<T>; // e.g. saveProgressLocal
}

const VesselInspection = () => {
    const [sortedQuestions, setSortedQuestions] = useState<any[]>([]);
    const [currentQuestionData, setCurrentQuestionData] = useState<any | null>(null);
    const [visible, setVisible] = React.useState(false);
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [snackbarVisible, setSnackbarVisible] = useState(false);
    const [snackbarMsg, setSnackbarMsg] = useState("");
    const [noData, setNoData] = useState(false);
    const sqlite = useSQLiteContext();
    const { currentInspection } = useInspection();
    const {
        responseFormData,
        hardwareFormData,
        processFormData,
        photoFormData,
        humanFormData,
        deletedObservation,
        clearAllFormData,
        hardwareObservationArray,
        processObservationArray,
        humanObservationArray,
        openObservationDrawer,
        setOpenObservationDrawer,
    } = useInspectionForm();
    const {
        questions,
        setQuestions,
    } = useQuestions();
    const { user } = useUser()

    const hideDialog = () => setVisible(false);

    const insets = useSafeAreaInsets();
    const { drawerRef } = useDrawer();
    const online = useOnlineStatus();
    const isOnline = Boolean(online?.isConnected && online?.isInternetReachable && online?.isBackendReachable)
    const Tab = createBottomTabNavigator();
    const headerHeight = 0;
    if (!currentInspection) {
        return (
            <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
                <ActivityIndicator size="large" color="#3194a0" />
                <Text style={{ marginTop: 2 }}>Loading inspection data…</Text>
                <Button style={{ marginTop: 3 }} onPress={() => refetch()}>
                    Retry
                </Button>
            </View>
        ); // or show a loader
    }
    const inspectionId = currentInspection.inspectionId ?? currentInspection.inspection_id ?? null
    const checklistId = user?.checklistId ?? currentInspection.checklist_id ?? null;
    const enabled = !!inspectionId && !!checklistId && !!sqlite;
    const kbOffset = useMemo(
        () => (Platform.OS === 'ios' ? insets.bottom + headerHeight + 2 : 0),
        [insets.top, headerHeight]
    );


    const normalizedUserRank = useMemo(
        () =>
            (user?.firstName ?? "")
                .toLowerCase()
                .trim()
                .replace(/\s+/g, ""),
        [user?.firstName]
    );

    const {
        data: queryData,
        error,
        isError,
        isLoading,
        refetch
    } = useQuery({
        queryKey: ["FetchInspectionData", inspectionId, checklistId, normalizedUserRank],
        enabled,
        networkMode: "always",
        staleTime: 10_000,
        retry: 2,
        queryFn: async () => {
            try {
                if (!inspectionId || !checklistId) {
                    throw new Error(`Missing params: inspectionId=${inspectionId}, checklistId=${checklistId}`);
                }

                //   if (isOnline) {
                // ✅ Online → fetch API
                // const res = await getInspectionDataBySelectedQuestions(
                //     Number(inspectionId),
                //     checklistId
                // );

                // if (!res?.data) throw new Error("Failed to fetch remote inspection data");

                // const all = res.data.questions ?? [];
                // const last = res.data.lastQuestion ?? null;

                // const filtered =
                //     normalizedUserRank === "master"
                //         ? all
                //         : all.filter((q: any) => {
                //             const r = String(q?.Ranks ?? "").toLowerCase().trim().replace(/\s+/g, "");
                //             return r === normalizedUserRank;
                //         });

                // return { sortedQuestionsData: filtered, lastQuestion: last };
                // } else {
                // ✅ Offline → fetch local SQLite
                const res = await getInspectionDataBySelectedInspectionIdLocal(
                    Number(inspectionId),
                    sqlite
                );


                if (!res) throw new Error("Failed to fetch local inspection data");
                const { questions = [], lastQuestion = null } = res.data;
                const filtered =
                    normalizedUserRank === "master"
                        ? questions
                        : questions.filter((q: any) => {
                            const r = String(q?.Ranks ?? "").toLowerCase().trim().replace(/\s+/g, "");
                            return r === normalizedUserRank;
                        });

                return { sortedQuestionsData: filtered, lastQuestion };
                // }
            } catch (err: any) {
                console.error("[FetchInspectionData queryFn] error:", err);
                setSnackbarMsg(err.message || "Something went wrong");
                setSnackbarVisible(true);
                throw err;
            }
        },
    })

    const list = useMemo(
        () => queryData?.sortedQuestionsData ?? [],
        [queryData]
    );

    const nextCurrent = useMemo(() => {
        if (!queryData) return null;
        if (queryData.lastQuestion) return queryData.lastQuestion;
        return list.length > 0 ? list[0] : null;
    }, [queryData, list]);

    const openDrawer = () => drawerRef.current?.openDrawer();
    const closeDrawer = () => drawerRef.current?.closeDrawer();

    useEffect(() => {
        if (!queryData) return;           // nothing fetched yet
        if (nextCurrent) {
            setCurrentQuestionData(nextCurrent);
            setSortedQuestions(list);
            setQuestions(list);
            setNoData(false);
        } else {
            setNoData(true);
            refetch()          // fetched but empty
        }
    }, [queryData, nextCurrent, list]);

    if (isLoading)
        return (
            <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
                <ActivityIndicator size="large" color="#3194a0" />
                <Text style={{ marginTop: 2 }}>Loading inspection data…</Text>
                <Button style={{ marginTop: 3 }} onPress={() => refetch()}>
                    Retry
                </Button>
            </View>
        );

    if (isError || noData || !currentQuestionData) {
        return (
            <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
                <Text style={{ color: "#FF3B30", marginBottom: 6 }}>
                    {(error as any)?.message || (noData ? "No questions available" : "Failed to load inspection data")}
                </Text>
                <Button style={{ marginTop: 3 }} onPress={() => refetch()}>
                    Retry
                </Button>
            </View>
        );
    }

    if (!enabled) {
        return (
            <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
                <ActivityIndicator size="large" color="#3194a0" />
                <Text style={{ marginTop: 6 }}>Preparing inspection…</Text>
            </View>
        );
    }

    const [chapter, section, question] =
        (currentQuestionData?.questionNo ?? "0.0.0").split(".");

    const navigateQuestion = (direction: "next" | "previous") => {
        if (!currentQuestionData || !sortedQuestions.length) return;
        const idx = sortedQuestions.findIndex(
            (q) => q.questionNo === currentQuestionData.questionNo
        );
        if (idx < 0) return;
        const nextIdx = direction === "next" ? idx + 1 : idx - 1;
        if (nextIdx < 0 || nextIdx >= sortedQuestions.length) return;

        clearAllFormData();
        setCurrentQuestionData(sortedQuestions[nextIdx]);
    };

    const currentIndex = currentQuestionData
        ? sortedQuestions.findIndex(q => q.questionNo === currentQuestionData.questionNo)
        : -1;

    const isFirst = currentIndex <= 0; // -1 or 0 -> treat as first
    const isLast = currentIndex === sortedQuestions.length - 1 && currentIndex >= 0;

    const validateQuestionData = (questionData: any): string | null => {
        const { responseType } = questionData;
        switch (responseType) {
            case "Text":
                if (!questionData.response?.trim()) return "Text option is required.";
                break;
            case "Disable Date After Today":
                if (!questionData.responseDate?.trim()) return "Date option is required.";
                break;
            case "IMO":
                if (!questionData.response?.trim()) return "IMO option is required.";
                break;
            case "Option":
                if (!questionData.responseOption?.trim()) return " option is required.";
                break;
            case "Time":
                if (!questionData.responseDate?.trim()) return "Date option is required.";
                break;
        }
        return null;
    };

    const guessMime = (name: string) => {
        const ext = name.split(".").pop()?.toLowerCase();
        switch (ext) {
            case "jpg":
            case "jpeg":
                return "image/jpeg";
            case "png":
                return "image/png";
            case "webp":
                return "image/webp";
            case "heic":
            case "heif":
                return "image/heic";
            default:
                return "application/octet-stream";
        }
    };

    async function toFormDataFile(input: { uri: string; name?: string; type?: string }) {
        const name =
            input.name ||
            (() => {
                try {
                    const last = input.uri.split(/[\/\\]/).pop() || "";
                    if (last.includes(".")) return last;
                } catch { }
                return `file-${Date.now()}.jpg`;
            })();

        const type = input.type || guessMime(name);

        if (!input.uri.startsWith("file://")) {
            const target = FileSystem.cacheDirectory + name;
            await FileSystem.copyAsync({ from: input.uri, to: target });
            return { uri: target, name, type };
        }
        return { uri: input.uri, name, type };
    }

    async function ensureUploadedFileHasBlob(file: any) {
        if (file.file && file.file.uri?.startsWith("file://")) {
            return file.file;
        }
        return toFormDataFile({
            uri: file.uri,
            name: file.name,
            type: file.type,
        });
    }

    const mapObsForOffline = (arr: any[] | undefined) =>
        (arr ?? []).map(o => ({
            id: o.id ?? null,
            selectedOption: o.selectedOption ?? null,
            selectedConcern: o.selectedConcern ?? null,
            comment: o.comment ?? null,
            // keep attachments metadata; the local layer can persist them
            attachments: (o.attachments ?? []).map((f: any) => ({
                id: f.id ?? null,
                uri: f.uri ?? f.url ?? null,
                name: f.name ?? f.fileName ?? null,
                type: f.type ?? null,
                size: f.size ?? null,
            })),
        }));

    const buildFormDataForApi = async () => {
        if (!currentQuestionData) throw new Error('No currentQuestionData');

        const formData = new FormData();

        // pack observation files just like your original code
        const appendObsFiles = async (
            arr: any[] | undefined,
            prefix: 'hardwareObservation' | 'processObservation' | 'humanObservation'
        ) => {
            if (!arr?.length) return;
            for (let obsIndex = 0; obsIndex < arr.length; obsIndex++) {
                const obs = arr[obsIndex];
                const newFiles = (obs.attachments || []).filter(
                    (f: any) => f.file || f.uri
                );
                const normalized = await Promise.all(
                    newFiles.map(async (f: any) => {
                        const fdFile = await ensureUploadedFileHasBlob(f); // <- your helper
                        return { fdFile, id: f.id };
                    })
                );
                for (const { fdFile, id } of normalized) {
                    const key = `${prefix}_${obsIndex}_${id}`;
                    const rnFile = { uri: fdFile.uri, name: fdFile.name, type: fdFile.type } as any;
                    formData.append(key, rnFile);
                }
            }
        };

        await appendObsFiles(hardwareObservationArray, 'hardwareObservation');
        await appendObsFiles(processObservationArray, 'processObservation');
        await appendObsFiles(humanObservationArray, 'humanObservation');

        const questionData = {
            response: responseFormData.response,
            remarks: responseFormData.remarks || photoFormData.remarks,
            IMOResponse: responseFormData.IMOResponse,
            responseDate: responseFormData.responseDate,
            responseOption: responseFormData.responseOption,
            responseType: currentQuestionData.responseType,
            deletedObservation,
            selectedHardWareOption: responseFormData.selectedHardWareOption,
            hardwareComment: hardwareFormData.hardwareComment,
            hardwareNOC: hardwareFormData.hardwareNOC,
            hardwareObservationArray: JSON.stringify(hardwareObservationArray),
            selectedProcessOption: responseFormData.selectedProcessOption,
            processComment: processFormData.processComment,
            processNOC: processFormData.processNOC,
            processObservationArray: JSON.stringify(processObservationArray),
            humanNOCphComment: photoFormData.photographComment,
            selected: humanFormData.humanNOC,
            humanObservationArray: JSON.stringify(humanObservationArray),
            selectedPhotographOption: photoFormData.selectedPhotographOption,
            radioControl: photoFormData.radioControl,
        };

        // validate same as before
        const err = validateQuestionData(questionData);
        if (err) throw new Error(err);

        const userProgress = {
            inspectionId: currentInspection.inspectionId,
            questionNo: currentQuestionData.questionNo,
            companyId: 1,
            inspectionType: currentInspection.inspectionType,
            questionData,
            userId: user?.userId,
        };

        // put questionData entries
        Object.entries(questionData).forEach(([key, value]) => {
            if (typeof value === 'object') formData.append(key, JSON.stringify(value));
            else formData.append(key, value ?? '');
        });

        // put userProgress (except questionData itself)
        Object.entries(userProgress).forEach(([key, value]) => {
            if (key === 'questionData') return;
            if (typeof value === 'object') formData.append(key, JSON.stringify(value));
            else formData.append(key, String(value ?? ''));
        });

        return { formData, questionData, userProgress };
    }

    const buildOfflinePayload = (questionData: any) => {
        if (!currentQuestionData) throw new Error('No currentQuestionData');
        console.log('currentInspection', currentInspection);

        return {
            // minimal top-level context for local save
            inspectionId: currentInspection.inspection_id ?? currentInspection.inspectionId,
            questionNo: currentQuestionData.questionNo,
            userId: user?.userId ?? null,
            companyId: 1,
            inspectionType: currentInspection.inspectionType,

            // core fields
            response: questionData.response,
            remarks: questionData.remarks,
            IMOResponse: questionData.IMOResponse,
            responseDate: questionData.responseDate,
            responseOption: questionData.responseOption,
            responseType: questionData.responseType,

            // observations + attachments metadata (not blobs)
            deletedObservation: questionData.deletedObservation,
            hardware: mapObsForOffline(hardwareObservationArray),
            process: mapObsForOffline(processObservationArray),
            human: mapObsForOffline(humanObservationArray),

            // photo section
            photographComment: photoFormData.photographComment ?? null,
            selectedPhotographOption: photoFormData.selectedPhotographOption ?? null,
            radioControl: photoFormData.radioControl ?? null,

            // extra fields used in your API body
            selectedHardWareOption: questionData.selectedHardWareOption ?? null,
            hardwareComment: questionData.hardwareComment ?? null,
            hardwareNOC: questionData.hardwareNOC ?? null,
            selectedProcessOption: questionData.selectedProcessOption ?? null,
            processComment: questionData.processComment ?? null,
            processNOC: questionData.processNOC ?? null,
            humanNOC: humanFormData.humanNOC ?? null,
        };
    }

    const handleSaveUserProgress = async () => {
        if (!currentQuestionData) return;

        // compute online flag like you already do
        // 1) Build API FormData and questionData (re-using your logic)
        const { formData, questionData } = await buildFormDataForApi();

        // 2) Build offline payload for your local layer
        const offlinePayload = buildOfflinePayload(questionData);

        // 3) Route the save
        const { source, result } = await saveUserProgressSmart({
            isOnline,
            formData,
            offlinePayload,
            apiSave: saveProgress,         // your existing API function
            localSave: storeUserProgressLocally,  // your local/offline function (you implement elsewhere)
        });

        // 4) Handle result exactly once
        if (result?.success) {
            // clear & advance UI like before
            clearAllFormData();
            navigateQuestion('next');
            setSortedQuestions(prev =>
                prev.map(q =>
                    q.questionNo === currentQuestionData.questionNo
                        ? { ...q, status: 'Completed' }
                        : q
                )
            );
        } else {
            // show error
            const msg = JSON.stringify(result);
            alert(msg);
        }
        //  await getrows(sqlite)

    }

    async function saveUserProgressSmart<T>({
        isOnline,
        formData,
        offlinePayload,
        apiSave,
        localSave,
    }: SaveSmartArgs<T>): Promise<{ source: 'api' | 'local'; result: any }> {
        if (isOnline) {
            try {
                const result = await apiSave(formData);
                return { source: 'api', result };
            } catch (e) {
                console.log('error', e)
            }
        }
        const result = await localSave(offlinePayload, sqlite);
        return { source: 'local', result };
    }

    const DrawerSidebar = ({ closeDrawer }: { closeDrawer: () => void }) => (
        <Sidebar
            sortedQuestions={sortedQuestions}
            closeDrawer={closeDrawer}
            setCurrentQuestionData={setCurrentQuestionData}
            currentQuestionData={currentQuestionData}
        />
    );

    return (
        <DrawerLayoutAndroid
            ref={drawerRef}
            drawerWidth={wp('30%')}
            drawerPosition="left"
            renderNavigationView={() => <DrawerSidebar closeDrawer={closeDrawer} />}
        >
            <View style={{ height: hp('88%'), }}>
                <View style={styles.centerRow}>
                    <Chip>{currentQuestionData?.sectionName}</Chip>
                </View>
                <View style={[styles.row, { width: '90%', alignSelf: 'center', alignItems: 'baseline' }]}>
                    <Button mode="outlined" onPress={() => router.push('/Filter')} style={{ alignItems: 'baseline' }}>
                        <Icon size={20} source={"filter-outline"} />
                        <Text>Filter</Text>
                    </Button>
                    <MaterialCommunityIcons name="message-reply-text" size={24} onPress={() => setVisible(true)} />
                </View>
                <View style={{ width: wp('90%'), alignSelf: 'center' }}>
                    <Text style={styles.h3}>
                        {`${currentQuestionData?.questionNo} : ${currentQuestionData?.Question || currentQuestionData?.question || ""}`}
                    </Text>
                </View>
                <View style={{ width: wp('90%'), alignSelf: 'center' }}>
                    <Text style={styles.h5}>
                        Chapter {chapter} &gt; Section {section} &gt; Question {question}
                    </Text>
                </View>
                <Tab.Navigator
                    tabBar={(props) => <TabBar {...props} />}
                    screenOptions={({ route }) => ({
                        headerShown: false,
                        animationEnabled: false,
                        tabBarIcon: ({ focused, color, size }) => {
                            switch (route.name) {
                                case "Responses":
                                    return (
                                        <MaterialCommunityIcons
                                            name={focused ? "file-question" : "file-question-outline"}
                                            size={size}
                                            color={color}
                                        />
                                    );
                                case "Operator":
                                    return (
                                        <FontAwesome
                                            name={focused ? "address-book" : "address-book-o"}
                                            size={size}
                                            color={color}
                                        />
                                    );
                                case "Guidance":
                                    return (
                                        <Ionicons
                                            name={focused ? "book-sharp" : "book-outline"}
                                            size={size}
                                            color={color}
                                        />
                                    );
                                case "Practical":
                                    return (
                                        <FontAwesome
                                            name={focused ? "file-text" : "file-text-o"}
                                            size={size}
                                            color={color}
                                        />
                                    );
                            }
                        },
                    })}
                >
                    <Tab.Screen name="Responses">
                        {() => (

                            <InspectionResponses
                                currentQuestionData={currentQuestionData}
                                setOpenObservationDrawer={setOpenObservationDrawer}
                                ExtraComponent={
                                    <ActionButton
                                        isFirst={isFirst}
                                        isLast={isLast}
                                        currentQuestionData={currentQuestionData}
                                        normalizedUserRank={normalizedUserRank}
                                        navigateQuestion={navigateQuestion}
                                        handleSaveUserProgress={handleSaveUserProgress}
                                    />
                                }
                            />
                        )}
                    </Tab.Screen>

                    <Tab.Screen name="Operator">
                        {() => (
                            <InspectionOperator
                                ExtraComponent={
                                    <ActionButton
                                        isFirst={isFirst}
                                        isLast={isLast}
                                        currentQuestionData={currentQuestionData}
                                        normalizedUserRank={normalizedUserRank}
                                        navigateQuestion={navigateQuestion}
                                        handleSaveUserProgress={handleSaveUserProgress}
                                    />
                                } />
                        )}

                    </Tab.Screen>


                    <Tab.Screen name="Guidance">
                        {() => (
                            <InspectionGuidance
                                inspectionGuidance={currentQuestionData?.inspectionGuidance}
                                expectedEvidence={currentQuestionData?.expectedEvidence}
                                inspectorActions={currentQuestionData?.inspectorActions}
                                negativeObservationGrounds={currentQuestionData?.negativeObservationGrounds}
                                ExtraComponent={
                                    <ActionButton
                                        isFirst={isFirst}
                                        isLast={isLast}
                                        currentQuestionData={currentQuestionData}
                                        normalizedUserRank={normalizedUserRank}
                                        navigateQuestion={navigateQuestion}
                                        handleSaveUserProgress={handleSaveUserProgress}
                                    />
                                }
                            />
                        )}
                    </Tab.Screen>

                    <Tab.Screen name="Practical">
                        {() => (
                            <InspectionPractical
                                hardwareGuidance={currentQuestionData?.hardwareGuidance}
                                processGuidance={currentQuestionData?.processGuidance}
                                humanGuidance={currentQuestionData?.humanGuidance}
                                tmsaGuidance={currentQuestionData?.tmsaGuidance}
                                ExtraComponent={
                                    <ActionButton
                                        isFirst={isFirst}
                                        isLast={isLast}
                                        currentQuestionData={currentQuestionData}
                                        normalizedUserRank={normalizedUserRank}
                                        navigateQuestion={navigateQuestion}
                                        handleSaveUserProgress={handleSaveUserProgress}
                                    />
                                }
                            />
                        )}
                    </Tab.Screen>
                </Tab.Navigator>
                {openObservationDrawer && (
                    <ObservationDrawer setOpenObservationDrawer={setOpenObservationDrawer} />
                )}
                <Portal>
                    <KeyboardAvoidingView
                        behavior={Platform.select({ ios: 'padding', android: 'height' })}
                        keyboardVerticalOffset={kbOffset}
                        style={StyleSheet.absoluteFill}
                    >
                        <Dialog visible={visible} onDismiss={hideDialog}>
                            <Dialog.ScrollArea style={{ padding: 0 }}>
                                <View >
                                    <Chat question={currentQuestionData?.question} />
                                </View>
                            </Dialog.ScrollArea>
                        </Dialog>
                    </KeyboardAvoidingView>
                </Portal>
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
            </View >
        </DrawerLayoutAndroid >
    )
}

const styles = StyleSheet.create({
    row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 8, marginHorizontal: 16 },
    centerRow: { flexDirection: 'row', justifyContent: 'center', marginVertical: 8 },
    h3: { fontSize: hp('1.6%'), fontWeight: 'bold', marginHorizontal: 16, marginVertical: hp('1%') },
    h5: { fontSize: hp('1.3%'), marginHorizontal: wp('2%') },
})
export default VesselInspection


