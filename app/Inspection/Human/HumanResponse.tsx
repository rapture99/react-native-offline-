import { useInspectionForm } from '@/contexts/InspectionFormContext';
import { UploadedFile } from '@/utils/types/FormDataTypes';
import React, { useCallback, useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, View } from 'react-native';
import { Button, Dialog, Divider, Icon, Portal, Text, TextInput } from 'react-native-paper';
import { ProgressStep, ProgressSteps } from 'react-native-progress-steps';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import HumanAccordion from './HumanAccordion';
const crewRanks = [
    "Senior Deck Officer",
    "Junior Deck Officer",
    "Senior Engineer Officer",
    "Junior Engineer Officer",
    "Rating",
    "Deck team task-historical",
    "Engine room team task-historical",
];

const humanNOCOptions = [
    "Not applicable - as instructed by question guidance.",
    "Equipment not fitted - therefore no procedure or familiarity.",
    "Vessel not certified to conduct the operation - therefore no familiarity.",
    "Inspection terminated before completion – not seen.",
    "Other - provide reason",
];

const humanOptions = [
    "Exceeded Normal Expectation",
    "As Expected",
    "Largely As Expected",
    "Not As Expected",
];

const OptionButton = ({ label, icon: Icon, onPress, selected }: any) => (
    <Button

        onPress={onPress}
        mode={selected ? "contained" : "outlined"}
        style={{
            margin: 6,
            borderRadius: 8,
            borderWidth: selected ? 0 : 1,
            borderColor: "#ccc",
        }}
        labelStyle={{
            fontSize: 14,
            fontWeight: "600",
            color: selected ? "#fff" : "#3194a0",
        }}
        buttonColor={selected ? "#3194a0" : undefined} // active bg

    // ensures text is visible
    >

        {label}

    </Button>
);

const HumanOptionsList = ({
    data,
    onSelect,
    selectedValue,
}: {
    data: string[];
    onSelect: (item: string) => void;
    selectedValue: string;
}) => (
    <FlatList
        scrollEnabled={false}
        data={data}
        keyExtractor={(item, index) => `${item}-${index}`}
        renderItem={({ item }) => (
            <View style={{ margin: 4 }}>
                <Button
                    onPress={() => onSelect(item)}
                    buttonColor={selectedValue === item ? "#3194a0" : "#808080c7"}
                    contentStyle={styles.buttonContent}
                >
                    <Text style={styles.text}>{item}</Text>
                </Button>
            </View>
        )}
    />
);



const HumanResponse = () => {
    const { responseFormData, setResponseFormData, openHumanSheet, humanObservationArray, setHumanObservationArray, setIsHumanExpanded, setOpenHumanSheet } = useInspectionForm();
    const [dialogState, setDialogState] = useState<"NONE" | "NA" | "ADD" | "NEW_OBS">("NONE");
    const [errors, setErrors] = useState(false);
    const [activeStep, setActiveStep] = useState(0);
    const [humanObservationValues, setHumanObservationValues] = useState({
        selectedOption: '',
        comment: '',
        pifComment: '',
        pifOption: '',
        selectedRank: '',
        attachments: [] as UploadedFile[]
    })
    const openDialog = (state: "NA" | "ADD") => {
        setDialogState(state);
    };
    const closeDialog = useCallback(() => setDialogState("NONE"), []);
    const handleGenerate = () => {
        try {
            closeDialog()
            const count = humanObservationArray?.length || 0;
            const observation = {
                observationType: "human",
                humanObservationNo: count + 1,
                selectedOption: humanObservationValues.selectedOption,
                comment: humanObservationValues.comment,
                pifComment: humanObservationValues.pifComment,
                pifOption: humanObservationValues.pifOption,
                selectedRank: humanObservationValues.selectedRank,
                attachments: humanObservationValues.attachments
            }
            setHumanObservationArray(prev => [...(prev || []), observation])
            setIsHumanExpanded(false),
                setOpenHumanSheet(false)
        }
        catch (error) {

        }
    };
    return (
        <SafeAreaView>
            <View style={styles.optionsContainer}>
                <OptionButton
                    label="Not Answerable"
                    onPress={() => openDialog("NA")}
                    icon={() => <Icon source={'trash-can'} size={3} />}
                />

                <OptionButton
                    label="Add Human"
                    onPress={() => openDialog("ADD")}
                    icon={() => <Icon source={'plus'} size={3} />} />

            </View>
            <Divider />
            <TextInput style={styles.input} />
            <Portal>
                <Dialog
                    visible={dialogState === "NA" || dialogState === "ADD"}
                    onDismiss={() => setDialogState("NONE")}
                >
                    <Dialog.Content style={[styles.content, { paddingTop: 0, marginTop: 0 }]}>

                        {dialogState === "NA" ? (
                            <>
                                <Text style={styles.dialogTitle}>Human Not Answerable</Text>
                                <Divider />

                                <Text style={styles.subtitle}>
                                    Select the most accurate nature of concern. You can add a brief reason below.
                                </Text>
                                <HumanOptionsList
                                    data={humanNOCOptions}
                                    selectedValue={responseFormData.humanNOC}
                                    onSelect={(item) =>
                                        setResponseFormData((prev) => ({ ...prev, humanNOC: item }))
                                    }
                                />
                                <Divider style={{ marginVertical: 10 }} />
                                <Button
                                    mode='contained-tonal'
                                    onPress={() => setDialogState("NONE")}
                                    style={{ padding: 10 }}
                                >
                                    <Text style={{ fontSize: hp(2) }}>Cancel</Text>
                                </Button>
                            </>
                        ) : (
                            <>
                                {/* Wrap ProgressSteps in flex container */}
                                <View style={{ flex: 1 }}>
                                    <ProgressSteps
                                        progressBarColor="#3194a0"
                                        activeStepIconColor="#3194a0"
                                        completedProgressBarColor="#3194a0"
                                        labelColor="white"
                                        activeLabelColor="#3194a0"
                                        activeStep={activeStep}

                                    >
                                        {/* Step 1 - Crew Rank */}
                                        <ProgressStep errors={errors} scrollable={true} label='Crew Rank'>
                                            <Text style={styles.subtitle}>
                                                Please Select your rank from the list below
                                            </Text>

                                            <View style={{ flex: 1, paddingVertical: 10 }}>
                                                <HumanOptionsList
                                                    data={crewRanks}
                                                    selectedValue={humanObservationValues.selectedRank}
                                                    onSelect={(item) =>
                                                        setHumanObservationValues((prev) => ({ ...prev, selectedRank: item }))
                                                    }
                                                />
                                            </View>
                                        </ProgressStep>

                                        {/* Step 2 - Human Option */}
                                        <ProgressStep errors={errors} label='Select Option'>
                                            <Text style={styles.subtitle}>
                                                Select the most accurate option based on your observation
                                            </Text>

                                            <View style={{ flex: 1, paddingVertical: hp(1) }}>
                                                <HumanOptionsList
                                                    data={humanOptions}
                                                    selectedValue={humanObservationValues.selectedOption}
                                                    onSelect={(item) =>
                                                        setHumanObservationValues((prev) => ({ ...prev, selectedOption: item }))
                                                    }
                                                />
                                            </View>
                                        </ProgressStep>

                                        {/* Step 3 - Add Comment */}
                                        <ProgressStep onSubmit={handleGenerate} label='PIF Factors'>
                                            <Text style={styles.subtitle}>
                                                Select the most accurate PIF Factors. You can add a brief reason below.
                                            </Text>
                                            <View style={{ flex: 1, paddingVertical: 10 }}>
                                                <HumanAccordion
                                                    selectedOption={humanObservationValues.selectedOption}
                                                    humanObservationValues={humanObservationValues}
                                                    setHumanObservationValues={setHumanObservationValues}

                                                />

                                            </View>
                                        </ProgressStep>
                                    </ProgressSteps>
                                </View>
                            </>
                        )}

                    </Dialog.Content>
                </Dialog>

            </Portal>

        </SafeAreaView>
    )
}
const styles = StyleSheet.create({
    input: {
        borderColor: "#3194a0",
        padding: 10,
        marginVertical: 10,
        borderRadius: 5,
    },
    optionsContainer: {
        gap: 5,
    },
    overlay: {
        backgroundColor: "#00000080",
    },
    dialogContent: {
        width: "90%",
        minHeight: "80%",
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 12,
    },
    dialogTitle: {
        marginVertical: hp(2),
        marginHorizontal: wp(2),
        fontSize: hp(2.5),
        fontWeight: '600'
    },
    buttonContent: {
        borderRadius: 2,
        padding: hp(0.5),
        marginVertical: hp(0.5)
    },

    label: {
        textTransform: 'none',
    },
    text: {
        color: 'white',
        fontSize: hp(1.3),
    },
    content: {
        backgroundColor: 'white',
        paddingVertical: 16,
        paddingHorizontal: 24,
        minHeight: '80%',
        borderRadius: 12,
        elevation: 5,
    },
    subtitle: {
        color: '#6b7280',
        margin: hp(1),
        fontSize: hp(1.3)
    },
});
export default HumanResponse