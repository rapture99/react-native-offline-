import { useOnlineStatus } from '@/app/net/useOnlineStatus';
import ImageUploader, { UploadedFile } from '@/components/ImageUploader';
import { useInspection } from '@/contexts/InspectionContext';
import { useInspectionForm } from '@/contexts/InspectionFormContext';
import { UserData } from '@/contexts/UserContext';
import * as Sentry from '@sentry/react-native';
import { useQuery } from '@tanstack/react-query';
import { useSQLiteContext } from 'expo-sqlite';
import React, { useEffect, useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Button, Card, Icon, RadioButton, Surface, Text, TextInput } from 'react-native-paper';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { fetchUserProgressLocally } from '../db/inspections.repo';
import HardwareResponse from './Hardware/HardwareResponse';
import HumanResponse from './Human/HumanResponse';
import ProcessResponse from './Process/ProcessResponse';
type InspectionResponsesType = {
    currentQuestionData: any;
    setOpenObservationDrawer: (arg0: boolean) => void;
    ExtraComponent?: React.ReactNode
};

const InspectionResponses = ({
    currentQuestionData,
    setOpenObservationDrawer,
    ExtraComponent
}: InspectionResponsesType) => {
    const {
        responseFormData,
        setResponseFormData,
        setHardwareObservationArray,
        hardwareObservationArray,
        processObservationArray,
        setProcessObservationArray,
        humanObservationArray,
        setHumanObservationArray,
        setSelectedAccordionValue
    } = useInspectionForm();

    const { currentInspection } = useInspection();
    const [isResponseDisabled, setIsResponseDisabled] = useState<boolean>(false);
    const [user] = useState<UserData | null>(null);
    const [isHWExpanded, setIsHWExpanded] = useState(false);
    const [isPCExpanded, setIsPCExpanded] = useState(false);
    const [isHUExpanded, setIsHUExpanded] = useState(false);
    const online = useOnlineStatus();
    const sqlite = useSQLiteContext();
    const isOnline = Boolean(
        online?.isConnected && online?.isInternetReachable && online?.isBackendReachable
    )
    const handleInputChange = (field: any, value: any) => {
        setResponseFormData((prev: any) => ({
            ...prev,
            [field]: value,
        }));
    };

    // const fetchUserProgress = async (questionNo: string, inspectionId: any) => {
    //     const res = await getUserProgress({ currentQuestion: questionNo, inspectionId });
    //     if (!res.success) throw new Error("Failed to fetch user progress");
    //     if (res.success) {
    //         setHardwareObservationArray(res.data.hardwareObservation);
    //         setProcessObservationArray(res.data.processObservation);
    //         setHumanObservationArray(res.data.HumanResponse);
    //         return res.data;
    //     }
    // };
    const inspectionId = currentInspection?.inspectionId ?? currentInspection?.inspection_id ?? null;
    const questionNo = currentQuestionData?.questionNo ?? null;
    const {
        data: userProgress,
        isError,
        error,
        isLoading,
        refetch
    } = useQuery({
        queryKey: currentQuestionData
            ? ["userProgress", questionNo, inspectionId]
            : ["userProgress", "empty"],
        queryFn: async () => {
            if (!questionNo || !inspectionId) return null;
            // if (isOnline) {
            // return fetchUserProgress(questionNo, inspectionId);
            // }
            const res = await fetchUserProgressLocally(questionNo, inspectionId, sqlite);
            console.log('fetchUserProgressLocally', res);
            if (!res) {
                // Sentry.logger.error('error', res)
                throw new Error("Failed to fetch user progress");
            }

            setHardwareObservationArray(res?.hardwareObservation ?? []);
            setProcessObservationArray(res?.processObservation ?? []);
            setHumanObservationArray(res?.HumanResponse ?? []);

            return res;
        },
        enabled: !!currentQuestionData?.questionNo && !!inspectionId,
    });

    useEffect(() => {
        if (!currentQuestionData || !user) return;
        if (
            currentQuestionData?.Ranks?.toLowerCase()?.trim().replace(/\s+/g, "") ===
            user.firstName
        ) {
            setIsResponseDisabled(false);
        } else {
            setIsResponseDisabled(true);
        }
    }, [currentQuestionData, user]);

    useEffect(() => {
        if (!userProgress || !currentQuestionData) return;

        setResponseFormData(prev => ({
            ...prev,
            response: userProgress.response,
            remarks: userProgress.remarks,
            IMOResponse: userProgress.imoResponse,
            responseDate: userProgress.responseDate,
            responseOption: userProgress.responseOption,
            hardwareComment: userProgress.hardwareComment ?? userProgress.hardware_comment,
            hardwareNAComment: userProgress.hardwareNAComment,
            hardwareNOC: userProgress.hardwareNOC ?? userProgress.hardware_noc,
            humanNOC: userProgress.humanNOC ?? userProgress.human_noc,
            humanNAComment: userProgress.humanNAComment,
            isHardwareNA: userProgress.isHardwareNA ?? userProgress.is_hardware_na,
            isHumanNA: userProgress.isHumanNA ?? userProgress.is_human_na,
            isProcessNA: userProgress.isProcessNA ?? userProgress.is_process_na,
            photographComment: userProgress.photographComment ?? userProgress.photograph_comment,
            photographNOC: userProgress.photographNOC ?? userProgress.photograph_noc,
            processNOC: userProgress.processNOC ?? userProgress.process_noc,
            processComment: userProgress.processComment ?? userProgress.process_comment,
            processNAComment: userProgress.processNAComment,
            selectedHardWareOption: userProgress.selectedHardWareOption ?? userProgress.selected_hard_ware_option,
            selectedHumanOption: userProgress.selectedHumanOption ?? userProgress.selected_human_option,
            selectedProcessOption: userProgress.selectedProcessOption ?? userProgress.selected_process_option,
            selectedPhotoghOption: userProgress.selectedPhotoghOption ?? userProgress.selected_photograph_option,
        }));

        if (currentQuestionData?.questionNo ?? userProgress.question_no === '1.1.1') {
            setResponseFormData(prev => ({
                ...prev,
                response: user?.vessel.vesselName || "",
            }));
        } else if (currentQuestionData?.questionNo ?? userProgress.question_no === '1.1.2') {
            setResponseFormData(prev => ({
                ...prev,
                response: user?.vessel.vesselImo || "",
            }));
        }
    }, [userProgress, currentQuestionData, user]);

    if (isLoading && !currentQuestionData) {
        return (
            <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
                <ActivityIndicator size="large" color="#3194a0" />
                <Text style={{ marginTop: 2 }}>Loading inspection data…</Text>
                <Button style={{ marginTop: 3 }} onPress={() => refetch()}>Retry</Button>
            </View>
        );
    }

    if (isError && !currentQuestionData) {
        return (
            <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
                <Text style={{ color: "red" }}>
                    {(error as any)?.message || "Failed to load inspection data"}
                </Text>
                <Button style={{ marginTop: 3 }} onPress={() => refetch()}>Retry</Button>
            </View>
        );
    }

    if (!currentQuestionData) {
        return null; // prevent rendering when no question data is available
    }

    return (
        <SafeAreaView style={{ flex: 1, overflow: 'scroll' }}>
            <View style={{ width: wp('90%'), margin: ('5%') }}>
                {currentQuestionData.responseType === "Standard" && (
                    <Card style={{ marginHorizontal: 12, marginVertical: 4, borderRadius: 8, }}>

                        <View style={{ gap: 10, padding: 10 }}>
                            <Surface elevation={2} style={{ borderRadius: 8, overflow: 'scroll' }}>
                                {/* Header: whole row toggles */}
                                <Pressable
                                    onPress={() => setIsHWExpanded(prev => !prev)}
                                    style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        backgroundColor: 'white',
                                        padding: hp(1),
                                    }}
                                >
                                    {/* Left: title */}
                                    <Text style={{ fontWeight: '700', color: '#3194a0', fontSize: hp(1.3) }}>Hardware</Text>

                                    {/* Right: actions */}
                                    <View style={{ flexDirection: 'row', alignItems: 'center', columnGap: 8 }}>
                                        {hardwareObservationArray?.length > 0 && (
                                            // Wrap the Button so its press doesn't toggle the header
                                            <Pressable
                                                onPress={(e) => {
                                                    e.stopPropagation(); // <-- key line
                                                }}
                                                hitSlop={8}
                                                style={{ borderRadius: 8, overflow: 'hidden' }}
                                            >
                                                <Button
                                                    mode="outlined"
                                                    onPress={() => {
                                                        setOpenObservationDrawer(true);
                                                        setSelectedAccordionValue('Hardware');
                                                    }}
                                                    style={{ borderColor: '#3194A0', padding: 0 }}
                                                    labelStyle={{ color: '#3194A0', fontSize: hp(1) }}
                                                >
                                                    View Observation ({hardwareObservationArray?.length || 0})
                                                </Button>
                                            </Pressable>
                                        )}

                                        {/* Chevron (still toggles via header press) */}
                                        <Icon source={isHWExpanded ? 'chevron-up' : 'chevron-down'} size={20} />
                                    </View>
                                </Pressable>

                                {/* Expanded content */}
                                {isHWExpanded && (
                                    <View style={{ paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#fff' }}>
                                        <HardwareResponse />
                                    </View>
                                )}
                            </Surface>
                        </View>

                        <View style={{ gap: 10, padding: 10 }}>
                            <Surface elevation={2} style={{ borderRadius: 8, overflow: 'hidden' }}>
                                {/* Header: whole row toggles */}
                                <Pressable
                                    onPress={() => setIsPCExpanded(prev => !prev)}
                                    style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        backgroundColor: 'white',
                                        padding: hp(1),
                                    }}
                                >
                                    {/* Left: title */}
                                    <Text style={{ fontWeight: '700', color: '#3194a0', fontSize: hp(1.3) }}>Process</Text>

                                    {/* Right: actions */}
                                    <View style={{ flexDirection: 'row', alignItems: 'center', columnGap: 8 }}>
                                        {processObservationArray?.length > 0 && (
                                            <Pressable
                                                onPress={(e) => {
                                                    e.stopPropagation();

                                                }}
                                                hitSlop={8}
                                                style={{ borderRadius: 8, overflow: 'hidden' }}
                                            >
                                                <Button
                                                    mode="outlined"
                                                    onPress={() => {
                                                        setOpenObservationDrawer(true);
                                                        setSelectedAccordionValue('Process');
                                                    }}
                                                    style={{ borderColor: '#3194A0' }}
                                                    labelStyle={{ color: '#3194A0', fontSize: hp(1) }}
                                                >
                                                    View Observation ({processObservationArray?.length || 0})
                                                </Button>
                                            </Pressable>
                                        )}

                                        {/* Chevron (still toggles via header press) */}
                                        <Icon source={isPCExpanded ? 'chevron-up' : 'chevron-down'} size={20} />
                                    </View>
                                </Pressable>

                                {/* Expanded content */}
                                {isPCExpanded && (
                                    <View style={{ paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#fff' }}>
                                        <ProcessResponse />
                                    </View>
                                )}
                            </Surface>
                        </View>

                        <View style={{ gap: 10, padding: 10 }}>
                            <Surface elevation={2} style={{ borderRadius: 8, overflow: 'hidden' }}>
                                {/* Header: whole row toggles */}
                                <Pressable
                                    onPress={() => setIsHUExpanded(prev => !prev)}
                                    style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        backgroundColor: 'white',
                                        padding: hp(1),
                                    }}
                                >
                                    {/* Left: title */}
                                    <Text style={{ fontWeight: '700', color: '#3194a0', fontSize: hp(1.3) }}>Human</Text>

                                    {/* Right: actions */}
                                    <View style={{ flexDirection: 'row', alignItems: 'center', columnGap: 8 }}>
                                        {humanObservationArray?.length > 0 && (
                                            // Wrap the Button so its press doesn't toggle the header
                                            <Pressable
                                                onPress={(e) => {
                                                    e.stopPropagation(); // <-- key line

                                                }}
                                                hitSlop={8}
                                                style={{ borderRadius: 8, overflow: 'hidden' }}
                                            >
                                                <Button
                                                    mode="outlined"
                                                    onPress={() => {
                                                        setOpenObservationDrawer(true);
                                                        setSelectedAccordionValue('Human');
                                                    }}
                                                    style={{ borderColor: '#3194A0' }}
                                                    labelStyle={{ color: '#3194A0' }}
                                                >
                                                    View Observation ({humanObservationArray?.length || 0})
                                                </Button>
                                            </Pressable>
                                        )}

                                        {/* Chevron (still toggles via header press) */}
                                        <Icon source={isHUExpanded ? 'chevron-up' : 'chevron-down'} size={20} />
                                    </View>
                                </Pressable>

                                {/* Expanded content */}
                                {isHUExpanded && (
                                    <View style={{ paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#fff' }}>
                                        <HumanResponse />
                                    </View>
                                )}
                            </Surface>
                        </View>
                    </Card>
                )
                }
                {
                    currentQuestionData.responseType !== "Standard" && (

                        <Card style={styles.card}>
                            <Card.Content>
                                <View style={styles.wrap}>
                                    {(currentQuestionData.responseType === 'Text' ||
                                        currentQuestionData.responseType === 'IMO' ||
                                        currentQuestionData.responseType === 'Time') && (
                                            <View>
                                                <Text style={styles.label}>Response</Text>
                                                <TextInput
                                                    mode="outlined"
                                                    dense
                                                    disabled={isResponseDisabled}
                                                    placeholder="Enter your response"
                                                    value={responseFormData.response ?? ''}
                                                    onChangeText={(t) =>
                                                        handleInputChange(
                                                            'response',
                                                            currentQuestionData.responseType === 'IMO' ? t.toUpperCase() : t
                                                        )
                                                    }
                                                    keyboardType={
                                                        currentQuestionData.responseType === 'Time'
                                                            ? 'numbers-and-punctuation'
                                                            : 'default'
                                                    }
                                                    autoCapitalize={currentQuestionData.responseType === 'IMO' ? 'characters' : 'none'}
                                                    maxLength={currentQuestionData.responseType === 'IMO' ? 7 : undefined}
                                                />
                                            </View>
                                        )}
                                    {(currentQuestionData.responseType === "Disable Date After Today" ||
                                        currentQuestionData.responseType === "Date") && (
                                            <View style={styles.wrap}>
                                                <Text style={styles.label}>
                                                    Response Date
                                                </Text>
                                                {/* <DatePickerModal value={responseFormData.responseDate} handleInputChange={handleInputChange} /> */}
                                            </View>
                                        )}
                                    {currentQuestionData.responseType === "Option" && (
                                        <View style={styles.wrap}>
                                            <Text style={styles.label}>
                                                Response Option
                                            </Text>
                                            <RadioButton.Group
                                                onValueChange={(val) => handleInputChange('response', val)}
                                                value={responseFormData.response ?? ''}
                                            >
                                                <View style={styles.optionsRow}>
                                                    {(currentQuestionData.options ?? ['Yes', 'No']).map((opt: any) => (
                                                        <View key={opt} style={styles.optionItem}>
                                                            <RadioButton value={opt} disabled={isResponseDisabled} />
                                                            <Text>{opt}</Text>
                                                        </View>
                                                    ))}
                                                </View>
                                            </RadioButton.Group>
                                        </View>
                                    )}
                                </View>
                                <View style={styles.wrap}>
                                    <Text style={styles.label}>Remarks</Text>
                                    <TextInput
                                        mode="outlined"

                                        multiline={true}
                                        numberOfLines={4}
                                        disabled={isResponseDisabled}
                                        placeholder="Enter your remark"
                                        value={responseFormData.remarks ?? ''}
                                        onChangeText={(text) => handleInputChange('remarks', text)}
                                    />
                                </View>
                                <View style={styles.wrap}>
                                    <Text style={styles.label}>Attachments</Text>
                                    <ImageUploader value={[]} onChange={function (next: UploadedFile[]): void {
                                        throw new Error('Function not implemented.');
                                    }} />
                                </View>
                            </Card.Content>
                        </Card>
                    )
                }
                <View style={{ marginTop: 20 }}>
                    {ExtraComponent}
                </View>
            </View >
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    surface: {
        padding: 8,
        height: 80,
        alignItems: 'center',
        justifyContent: 'center',
    },
    card: { marginHorizontal: 12, marginVertical: 4, borderRadius: 8, elevation: 2 },
    wrap: { gap: 10, marginTop: 10 },
    label: { fontWeight: '700', fontSize: 12, marginBottom: 6 },
    optionsRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 12 },
    optionItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
});

export default InspectionResponses;
