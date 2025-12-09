import { useUser } from '@/contexts/UserContext';
import { useMutation } from '@tanstack/react-query';
import { router } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import React, { useState } from 'react';
import { Pressable, StyleSheet, TouchableWithoutFeedback, View } from 'react-native';
import { Button, Card, Checkbox, IconButton, Menu, Surface, Text, TextInput } from 'react-native-paper';
import { DatePickerModal } from 'react-native-paper-dates';
import { ProgressStep, ProgressSteps } from 'react-native-progress-steps';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { CreateNewVesselInspectionLocally, getQuestionsByVesselsDrizzle } from '../db/inspections.repo';

type Question = {
    questionNo: string;
    Question: string;
    sectionName: string;
    questionType: string;
    rank: string;
};

type GroupedQuestions = {
    [sectionName: string]: Question[];
};

type VesselTypeKey = 'isChemical' | 'isLNG' | 'isLPG' | 'isOil';

const VesselType = [
    { label: "Chemical", value: "isChemical" },
    { label: "LNG", value: "isLNG" },
    { label: "LPG", value: "isLPG" },
    { label: "Oil", value: "isOil" },
];

// SectionAccordion component
const SectionAccordion: React.FC<{
    sectionName: string;
    questions: Question[];
    checkedMap: Record<string, boolean>;
    setCheckedMap: (map: Record<string, boolean>) => void;
    setQuestionsRanks: (updated: Record<string, string>) => void; // new prop to set ranks
    questionsRanks: Record<string, string>;
}> = ({ sectionName, questions, checkedMap, setCheckedMap, setQuestionsRanks, questionsRanks }) => {
    const [expanded, setExpanded] = useState(false);
    const [sectionChecked, setSectionChecked] = useState(false);
    const [visible, setVisible] = React.useState(false);
    const [menuVisible, setMenuVisible] = useState(false);
    const openMenu = () => setVisible(true);

    const closeMenu = () => setVisible(false);
    const toggleSection = () => setExpanded(prev => !prev);

    const toggleHeaderCheckbox = () => {
        const next = !sectionChecked;
        setSectionChecked(next);
        const nextMap = { ...checkedMap };
        questions.forEach(q => (nextMap[q.questionNo] = next));
        setCheckedMap(nextMap);
    };

    const toggleRow = (id: string) => {
        const nextMap = { ...checkedMap, [id]: !checkedMap[id] };
        setCheckedMap(nextMap);
    };
    const ranks = [
        "Master",
        "Chief Officer",
        "Second Officer",
        "Third Officer",
        "Chief Engineer",
        "Second Engineer",
        "Third Engineer",
        "Fourth Engineer",
        "ETO",
        "Gas Engineer",
        "Chief Cook",
    ];
    const setRanksForSection = (rank: string) => {
        const updatedRanks = { ...questionsRanks };
        questions.forEach(q => {
            updatedRanks[q.questionNo] = rank;
        });
        setQuestionsRanks(updatedRanks);
        setMenuVisible(false);
    };
    return (
        <Card style={styles.sectionCard}>
            <Pressable onPress={toggleSection} style={styles.sectionHeader}>
                <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                    <Checkbox status={sectionChecked ? "checked" : "unchecked"} onPress={toggleHeaderCheckbox} />
                    <Text style={styles.sectionTitle}>{sectionName}</Text>
                </View>

                <Menu
                    visible={menuVisible}
                    onDismiss={() => setMenuVisible(false)}
                    anchor={
                        <Button mode='outlined' onPress={() => setMenuVisible(true)}>
                            Set all ranks
                        </Button>
                    }
                >
                    {ranks.map((rank) => (
                        <Menu.Item
                            key={rank}
                            onPress={() => setRanksForSection(rank)}
                            title={rank}
                        />
                    ))}
                </Menu>
            </Pressable>
            {expanded && questions.map(q => (
                <View key={q.questionNo} style={styles.row}>
                    <Checkbox
                        status={checkedMap[q.questionNo] ? "checked" : "unchecked"}
                        onPress={() => toggleRow(q.questionNo)}
                    />
                    <Text style={styles.rowLabel}>{q.Question}</Text>
                    <Text style={{ marginLeft: 12, fontStyle: 'italic' }}>
                        {questionsRanks[q.questionNo] || q.rank}
                    </Text>
                </View>
            ))}
        </Card>
    );
};

const CreateInspectionForm = () => {
    const { user } = useUser();
    const sqlite = useSQLiteContext();
    const [date, setDate] = useState<Date | undefined>(undefined);
    const [openCalendar, setOpenCalendar] = useState(false);
    const [place, setPlace] = useState("");
    const [name, SetName] = useState("");
    const [remarks, setRemarks] = useState("");
    const [inspectorNames, setInspectorNames] = useState([""]);
    const [vesselTypeFlags, setVesselTypeFlags] = useState<Record<VesselTypeKey, boolean>>({
        isChemical: false,
        isLNG: false,
        isLPG: false,
        isOil: false,
    });
    const [questionsRanks, setQuestionsRanks] = useState<Record<string, string>>({});
    const [groupedQuestions, setGroupedQuestions] = useState<GroupedQuestions>({});
    const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
    const [menuVisible, setMenuVisible] = useState(false);
    const [inspectionType, setInspectionType] = useState<boolean>(false);

    const options = [
        { label: 'Pre Inspection', value: true },
        { label: 'Standard Inspection', value: false },
    ];

    const toggleSelection = (key: VesselTypeKey) => {
        setVesselTypeFlags(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const handleInspectorNameChange = (text: string, index: number) => {
        const updated = [...inspectorNames];
        updated[index] = text;
        setInspectorNames(updated);
    };

    const addInspector = () => setInspectorNames([...inspectorNames, ""]);
    const removeInspector = (index: number) =>
        setInspectorNames(inspectorNames.filter((_, i) => i !== index));

    const getQuestionsFromVesselType = async (): Promise<any> => {
        const response = await getQuestionsByVesselsDrizzle(sqlite, vesselTypeFlags, inspectionType, user?.checklistId);

        if (!response.success) throw new Error("Failed to fetch inspection data");
        return response.data;
    };

    // Fetch Questions Mutation Q
    const fetchQuestionsMutation = useMutation({
        mutationFn: getQuestionsFromVesselType,
        onSuccess: (questions) => {
            const grouped = questions.reduce((acc: { [x: string]: any[]; }, q: { sectionName: any; }) => {
                const section = q.sectionName;
                if (!acc[section]) acc[section] = [];
                acc[section].push(q);
                return acc;
            }, {} as GroupedQuestions);
            setGroupedQuestions(grouped);
            // Initialize checkedMap & questionsRanks for all questions
            const initialChecked: Record<string, boolean> = {};
            const initialRanks: Record<string, string> = {};
            questions.forEach((q: { questionNo: string | number; }) => {
                initialChecked[q.questionNo] = false;
                initialRanks[q.questionNo] = '';
            });
            setCheckedMap(initialChecked);
            setQuestionsRanks(initialRanks);
        },

    },
    );

    // Helper to get checked questions
    const getCheckedQuestions = (): Question[] => {
        const checked: Question[] = [];
        for (const section in groupedQuestions) {
            for (const q of groupedQuestions[section]) {
                if (checkedMap[q.questionNo]) checked.push(q);
            }
        }
        return checked;
    };

    // Create Inspection Mutation
    const createInspectionMutation = useMutation({
        mutationFn: async () => {
            // 1️⃣ Validate preconditions
            if (!user?.vesselId || !user?.userId) {
                throw new Error("User or vesselId is not defined");
            }
            if (!sqlite) {
                throw new Error("SQLite database not initialized");
            }

            const checkedQuestions = getCheckedQuestions();
            if (!checkedQuestions.length) {
                throw new Error("No questions selected");
            }

            // 2️⃣ Prepare payload
            const data = {
                vesselId: user.vesselId,
                userId: user.userId,
                isPIQ: inspectionType,
                dateOfInspection: date,
                placeOfInspection: place,
                inspectorNames,
                checklistRemark: remarks,
                isReviewCompleted: false,
                progress: "0",
                status: "",
                inspectionName: name,
                questions: checkedQuestions,
            };

            console.log("Creating inspection with payload:", data);

            // 3️⃣ Call local insertion function
            const response = await CreateNewVesselInspectionLocally(data, sqlite);

            if (!response.success) {
                throw new Error(response.error?.message || "Failed to create inspection locally");
            }

            return response;
        },
        onSuccess: () => {
            console.log("Inspection created successfully, redirecting...");
            router.replace("/Dashboard/MainDashboard");
        },
        onError: (err: any) => {
            console.error("Create inspection failed:", err);
            alert(`Failed to create inspection: ${err.message || JSON.stringify(err)}`);
        },
    });

    return (
        <View style={{ height: hp('85%'), paddingTop: hp('2%'), alignItems: 'center' }}>
            <Surface elevation={2} style={{ borderRadius: 8, flex: 1, width: '95%', alignItems: 'center' }}>
                <Text variant='titleLarge' style={{ top: 20 }}>Create Inspection</Text>

                <ProgressSteps
                    borderWidth={3}
                    progressBarColor="#3194a0"
                    activeStepIconBorderColor="#3194a0"
                    completedStepIconColor="#3194a0"
                    activeStepIconColor="#3194a0"
                    completedProgressBarColor="#3194a0"
                    activeLabelColor="#3194a0"
                    activeStepNumColor="#FFFFFF"
                    completedStepNumColor="#FFFFFF"
                    disabledStepNumColor="#FFFFFF"
                    completedCheckColor="#FFFFFF"
                    labelFontSize={hp(1)}

                >
                    <ProgressStep onNext={() => fetchQuestionsMutation.mutate()} label='Details'>
                        <View style={{ paddingHorizontal: 16, gap: 16 }}>
                            <View style={{ marginVertical: 12 }}>
                                <Text style={{ marginBottom: 4 }}>Inspection Type</Text>
                                <Menu
                                    visible={menuVisible}
                                    onDismiss={() => setMenuVisible(false)}
                                    anchor={
                                        <TouchableWithoutFeedback onPress={() => setMenuVisible(true)}>
                                            <View pointerEvents="box-only">
                                                <TextInput
                                                    mode="outlined"
                                                    value={options.find(opt => opt.value === inspectionType)?.label || ''}
                                                    placeholder="Select Inspection Type"
                                                    editable={false}
                                                    right={
                                                        <TextInput.Icon
                                                            icon="menu-down"
                                                            onPress={() => setMenuVisible(true)}
                                                        />
                                                    }
                                                />
                                            </View>
                                        </TouchableWithoutFeedback>
                                    }
                                >
                                    {options.map(opt => (
                                        <Menu.Item
                                            key={String(opt.value)}
                                            onPress={() => {
                                                setInspectionType(opt.value);
                                                setMenuVisible(false);
                                            }}
                                            title={opt.label}

                                            contentStyle={{ width: '100%' }}
                                        />
                                    ))}
                                </Menu>
                            </View>
                            <View style={{ flexDirection: 'row', gap: 16 }}>
                                <View style={{ flex: 1 }}>
                                    <Text variant="titleSmall" style={{ marginBottom: 6 }}>Name of Inspection</Text>
                                    <TextInput
                                        mode="outlined"
                                        value={name}
                                        onChangeText={SetName}
                                        placeholder="Enter Name"
                                    />
                                </View>
                                <View style={{ flex: 1 }}>
                                    <Text variant="titleSmall" style={{ marginBottom: 6 }}>Place of Inspection</Text>
                                    <TextInput
                                        mode="outlined"
                                        value={place}
                                        onChangeText={setPlace}
                                        placeholder="Enter Place"
                                    />
                                </View>
                            </View>
                            <TouchableWithoutFeedback onPress={() => setOpenCalendar(true)}>
                                <View style={{ flex: 1 }}>
                                    <Text variant="titleSmall" style={{ marginBottom: 6 }}>Date of Inspection</Text>
                                    <TextInput
                                        mode="outlined"
                                        value={date ? date.toDateString() : ''}
                                        placeholder="Select Date"
                                        editable={false}
                                        right={<TextInput.Icon icon="calendar" />}
                                        onPressIn={() => setOpenCalendar(true)}
                                    />

                                    <DatePickerModal
                                        locale="en"
                                        mode="single"
                                        visible={openCalendar}
                                        onDismiss={() => setOpenCalendar(false)}
                                        date={date}
                                        onConfirm={({ date }) => {
                                            setOpenCalendar(false);
                                            if (date) setDate(date);
                                        }}
                                    // optional constraints:
                                    // validRange={{ endDate: new Date() }} // disallow future dates
                                    />

                                </View>
                            </TouchableWithoutFeedback>
                            {/* Inspectors */}
                            < Text variant="titleSmall" > Name(s) of Inspector</Text>
                            {inspectorNames.map((name, index) => (
                                <View key={index} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                                    <TextInput
                                        mode="outlined"
                                        style={{ flex: 1 }}
                                        value={name}
                                        placeholder={`Inspector ${index + 1}`}
                                        onChangeText={(text) => handleInspectorNameChange(text, index)}
                                    />
                                    {index === 0 ? (
                                        <IconButton
                                            mode="contained-tonal"
                                            icon="plus"
                                            onPress={addInspector}
                                            accessibilityLabel="Add inspector"
                                        />
                                    ) : (
                                        <IconButton
                                            mode="contained-tonal"
                                            icon="minus"
                                            onPress={() => removeInspector(index)}
                                            accessibilityLabel={`Remove Inspector ${index + 1}`}
                                        />
                                    )}
                                </View>
                            ))}

                            {/* Remarks */}
                            <Text variant="titleSmall">Remarks</Text>
                            <TextInput
                                mode="outlined"
                                value={remarks}
                                onChangeText={setRemarks}
                                placeholder="Write remarks..."
                                multiline
                                numberOfLines={4}
                            />

                            {/* Select Vessel Type (chip-like checkboxes) */}
                            <Text variant="titleSmall">Select Vessel Type</Text>
                            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
                                {VesselType.map(({ label, value }) => {
                                    const checked = vesselTypeFlags[value as VesselTypeKey];
                                    return (
                                        <View
                                            key={value}
                                            style={{
                                                flexDirection: 'row',
                                                alignItems: 'center',
                                                gap: 8,
                                                paddingVertical: 8,
                                                paddingHorizontal: 12,
                                                borderRadius: 12,
                                                borderWidth: 1,
                                                borderColor: '#d4d4d4',
                                                backgroundColor: checked ? 'rgba(49,148,160,0.12)' : 'transparent',
                                            }}
                                        >
                                            <Checkbox
                                                status={checked ? 'checked' : 'unchecked'}
                                                onPress={() => toggleSelection(value as VesselTypeKey)}
                                            />
                                            <Text>{label}</Text>
                                        </View>
                                    );
                                })}
                            </View>
                        </View>
                    </ProgressStep>

                    <ProgressStep label="Questions" onSubmit={() => createInspectionMutation.mutate()}>
                        <View style={{ flex: 1, width: '100%' }}>
                            {Object.keys(groupedQuestions).length > 0 ? (
                                <>
                                    {Object.entries(groupedQuestions).map(([section, questions]) => (
                                        <SectionAccordion
                                            key={section}
                                            sectionName={section}
                                            questions={questions}
                                            checkedMap={checkedMap}
                                            setCheckedMap={setCheckedMap}
                                            questionsRanks={questionsRanks}
                                            setQuestionsRanks={setQuestionsRanks}
                                        />
                                    ))}
                                </>
                            ) : (
                                <>
                                    <Text>No questions fetched yet</Text>
                                    {/* <Button mode='contained-tonal' onPress={() => }>retry</Button> */}
                                </>
                            )}
                        </View>
                    </ProgressStep>
                </ProgressSteps>
            </Surface>
        </View>
    );
};

const styles = StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 8, columnGap: 8 },
    rowLabel: { flex: 1 },
    sectionCard: { marginVertical: 6, padding: 8, borderRadius: 8 },
    sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 8 },
    sectionTitle: { fontSize: 16, fontWeight: "600" },
});

export default CreateInspectionForm;
