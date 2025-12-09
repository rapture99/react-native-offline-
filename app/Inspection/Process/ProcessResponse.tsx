import { useInspectionForm } from '@/contexts/InspectionFormContext';
import { UploadedFile } from '@/utils/types/FormDataTypes';
import React, { useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, View } from 'react-native';
import { Button, Dialog, IconButton, Portal, Text, TextInput } from 'react-native-paper';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import ProcessAccordion from './ProcessAccordion/ProcessAccordion';
const processOptions = [
    "Not Answerable",
    "Procedure AND/OR Checklist Sighted",
    `Procedure AND/OR Checklist Sighted \u270E`,
    "Procedure Missing, Inadequate Or Inaccurate",
];
const ProcessResponse = () => {
    const { responseFormData, setResponseFormData, openProcessSheet, setOpenProcessSheet, processObservationArray, setProcessObservationArray, setIsProcessExpanded } = useInspectionForm();
    const [processObservationValues, setProcessObservationValues] = useState({
        comment: '',
        selectedOption: '',
        selectedConcern: '',
        attachments: [] as UploadedFile[]
    })
    const [processCommentError, setProcessCommentError] = useState("");
    const handleSelectedProcessOption = (item: string) => {
        setResponseFormData((prev: any) => ({
            ...prev,
            selectedProcessOption: item,
        }));
        if (item !== "Procedure Missing, Inadequate Or Inaccurate") setProcessObservationArray([])
        if (item === "Not Answerable" || item === "Procedure Missing, Inadequate Or Inaccurate") setOpenProcessSheet(true)

    }


    return (
        <SafeAreaView>
            <View >
                <FlatList
                    scrollEnabled={false}
                    data={processOptions}
                    keyExtractor={(_, index) => index.toString()}
                    renderItem={({ item, index }) => (
                        <Button
                            key={index}
                            mode={responseFormData.selectedProcessOption === item ? "contained" : "outlined"}
                            onPress={() => handleSelectedProcessOption(item)}
                            style={{
                                margin: hp(0.5),
                                borderRadius: 8,
                                borderWidth: responseFormData.selectedProcessOption === item ? 0 : 1,
                                borderColor: "#ccc",
                            }}
                            labelStyle={{
                                fontSize: hp('1.2%'),
                                fontWeight: "600",
                                color: responseFormData.selectedProcessOption === item ? "#fff" : "#3194a0",
                            }}
                            buttonColor={responseFormData.selectedProcessOption === item ? "#3194a0" : undefined}
                        >
                            {item}
                        </Button>
                    )}
                />
                <TextInput value={responseFormData.processComment}
                    onChangeText={(txt) => {
                        setResponseFormData((prev) => ({ ...prev, processComment: txt }))
                        setProcessCommentError("");
                    }}
                    onBlur={() => {
                        const comment = responseFormData.processComment;

                        if (
                            responseFormData.selectedProcessOption.includes('\u270E') &&
                            comment === ""
                        ) {

                        } else {
                            setProcessCommentError("");
                        }
                    }}
                    style={[styles.input]} />
                {processCommentError !== "" && (
                    <Text style={{ color: "red", marginTop: 4 }}>{processCommentError}</Text>
                )}
                {processCommentError ? (
                    <Text style={{ color: "red", marginTop: 4 }}>{processCommentError}</Text>
                ) : null}
                <Portal>
                    <Dialog visible={openProcessSheet} onDismiss={() => setOpenProcessSheet(false)}>

                        <Dialog.Content style={[styles.content, { paddingTop: 0, marginTop: 0 }]}>
                            <ProcessAccordion
                                selectedProcessOption={responseFormData.selectedProcessOption}
                                setOpenProcessSheet={setOpenProcessSheet}
                                processObservationArray={processObservationArray}
                                setProcessObservationArray={setProcessObservationArray}
                                setIsProcessExpanded={setIsProcessExpanded}
                                processObservationValues={processObservationValues}
                                setProcessObservationValues={setProcessObservationValues}
                                responseFormData={responseFormData}
                                setResponseFormData={setResponseFormData}
                            />
                            <IconButton
                                icon="close"
                                onPress={() => setOpenProcessSheet(false)}
                                size={24}
                                style={styles.closeButton}
                            />
                        </Dialog.Content>
                    </Dialog>

                </Portal>
            </View>
        </SafeAreaView>
    )
}
const styles = StyleSheet.create({
    input: {
        borderWidth: 1,
        borderColor: "gray",
        padding: 10,
        marginVertical: 10,
        borderRadius: 5,
    },
    attachmentText: {
        fontSize: 12,
        color: "#555",
    },
    closeButton: {
        position: 'absolute',
        top: 10,
        right: 10,
    },
    content: {
        backgroundColor: 'white',

        paddingHorizontal: 24,
        minHeight: '80%',
        borderRadius: 12,

    },
});
export default ProcessResponse