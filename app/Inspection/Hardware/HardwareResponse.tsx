import { useInspectionForm } from '@/contexts/InspectionFormContext';
import { UploadedFile } from '@/utils/types/FormDataTypes';
import React, { useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, View } from 'react-native';
import { Button, Dialog, IconButton, Portal, Text, TextInput } from 'react-native-paper';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import HardwareAccordion from './HardwareAccordion/HardwareAccordion';

const hardwareOptions = [
    "Not Answerable",
    "Free from Obvious Deterioration OR Deficiency",
    "Slight Superficial Deterioration",
    `Slight Superficial Deterioration \u270E`,
    "Observable OR Detectable Deficiency",
]

const HardwareResponse = () => {
    const [
        hardwareObservationValues,
        setHardwareObservationValues
    ] = useState({
        comment: '',
        selectedOption: '',
        selectedConcern: '',
        attachments: [] as UploadedFile[]
    })
    const [hardwareCommentError, setHardwareCommentError] = useState("");
    const {
        responseFormData,
        setResponseFormData,
        openHardwareSheet,
        setOpenHardwareSheet,
        hardwareObservationArray,
        setHardwareObservationArray,
        setIsHardwareExpanded
    } = useInspectionForm();


    const handleSelectedHardwareOptions = (item: string) => {
        setResponseFormData((prev: any) => ({
            ...prev,
            selectedHardWareOption: item,
        }));
        if (item !== "Observable OR Detectable Deficiency") setHardwareObservationArray([])
        if (item === "Not Answerable" || item === "Observable OR Detectable Deficiency") { setOpenHardwareSheet(true) }
    }
    return (
        <SafeAreaView >
            <View >
                <FlatList
                    scrollEnabled={false}
                    data={hardwareOptions}
                    keyExtractor={(_, index) => index.toString()}
                    renderItem={({ item, index }) => (

                        <Button
                            key={index}
                            mode={responseFormData.selectedHardWareOption === item ? "contained" : "outlined"}
                            onPress={() => handleSelectedHardwareOptions(item)}
                            style={{
                                margin: hp(0.5),
                                borderRadius: 8,
                                borderWidth: responseFormData.selectedHardWareOption === item ? 0 : 1,
                                borderColor: "#ccc",
                            }}
                            labelStyle={{
                                fontSize: hp('1.2%'),
                                fontWeight: "600",
                                color: responseFormData.selectedHardWareOption === item ? "#fff" : "#3194a0",
                            }}
                            buttonColor={responseFormData.selectedHardWareOption === item ? "#3194a0" : undefined} // active bg
                        >
                            {item}
                        </Button>

                    )}
                />
            </View>

            <TextInput
                value={responseFormData.hardwareComment}
                onChangeText={(txt) => {
                    setResponseFormData((prev) => ({ ...prev, hardwareComment: txt }));
                    setHardwareCommentError("");
                }}
                onBlur={() => {
                    const selectedOption = responseFormData.selectedHardWareOption
                    const comment = responseFormData.hardwareComment;
                    if (
                        responseFormData.selectedHardWareOption.includes('\u270E') &&
                        comment === ""
                    ) {
                    } else {
                        setHardwareCommentError("");
                    }
                }}
                style={[
                    styles.input,
                    hardwareCommentError ? { borderColor: "red", borderWidth: 1 } : { borderColor: "grey", borderWidth: 1 },
                ]}
            />
            {
                hardwareCommentError !== "" && (
                    <Text style={{ color: "red", marginTop: 4 }}>{hardwareCommentError}</Text>
                )
            }
            {
                hardwareCommentError ? (
                    <Text style={{ color: "red", marginTop: 4 }}>{hardwareCommentError}</Text>
                ) : null
            }
            <Portal>
                <Dialog visible={openHardwareSheet} onDismiss={() => setOpenHardwareSheet(false)}>
                    <Dialog.Content style={[styles.content, { paddingTop: 0, marginTop: 0 }]}>
                        <HardwareAccordion
                            selectedHardwareOption={responseFormData.selectedHardWareOption}
                            hardwareObservationValues={hardwareObservationValues}
                            setHardwareObservationValues={setHardwareObservationValues}
                            hardwareObservationArray={hardwareObservationArray}
                            setHardwareObservationArray={setHardwareObservationArray}
                            setIsHardwareExpanded={setIsHardwareExpanded}
                            setOpenHardwareSheet={setOpenHardwareSheet}
                            responseFormData={responseFormData}
                            setResponseFormData={setResponseFormData}
                        />
                        <IconButton
                            icon="close"
                            onPress={() => setOpenHardwareSheet(false)}
                            size={24}
                            style={styles.closeButton}
                        />
                    </Dialog.Content>
                </Dialog>
            </Portal>
        </SafeAreaView >
    )
}
const styles = StyleSheet.create({
    snackbarText: {
        color: "white",
        marginLeft: 8, // Add space between the icon and text
    },
    snackbarContent: {
        flexDirection: "row", // Align items horizontally
        alignItems: "center", // Vertically align items
        justifyContent: "flex-start", // Align to the left
        paddingHorizontal: 8, // Add padding around the content
    },
    fileItem: {
        width: "100%", // Adjust width for better layout
        marginBottom: 16,
        alignItems: "center", // Center align text and image
        borderRadius: 10,
        padding: 5,
    },
    text: {
        fontSize: 12,
        textAlign: "center",
    },
    imageContainer: {
        position: "relative", // Enable positioning for child elements
    },
    downloadIcon: {
        position: "absolute",
        top: 5, // Position from the top
        right: 5, // Position from the right
        backgroundColor: "rgba(255, 255, 255, 0.7)", // Add a semi-transparent background
        padding: 2,
        borderRadius: 20, // Rounded icon
    },
    image: {
        maxHeight: 100,
        maxWidth: 100,
        minHeight: 100,
        minWidth: 100,
        marginBottom: 8,
        borderRadius: 10,
    },
    input: {
        borderWidth: 1,

        padding: 10,
        marginVertical: 10,
        borderRadius: 5,
    },
    treeContainer: {
        width: "100%",
        marginBottom: 20,
    },
    optionsContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
    },
    optionButton: {
        borderRadius: 50,

        marginBottom: 10,
        width: "100%",
    },
    nocContainer: {
        marginTop: 20,
    },
    nocOption: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 10,
        width: "90%",
    },
    modalContent: {
        padding: 20,
        marginHorizontal: 20,
        borderRadius: 10,
        alignItems: "center",
    },
    modalHeader: {
        flexDirection: "row",
        justifyContent: "space-between",

        width: "100%",
        alignItems: "center",
        borderBottomColor: "gray",
        borderBottomWidth: 1,
        marginBottom: 5,
    },

    cardContainer: {
        marginTop: 20,
        width: "100%",
    },
    noDataContainer: {
        padding: 20,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 10,
    },
    noDataText: {
        color: "gray",
        fontSize: 16,
        fontWeight: "bold",
    },
    card: {
        padding: 10,
        marginTop: 15,
        borderRadius: 10,
        borderColor: "#e0e0e0",
        borderWidth: 1,
        width: "100%",
    },
    cardTitle: {},
    cardSubTitle: {
        fontSize: 14,
        marginBottom: 3,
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
        paddingVertical: 16,
        paddingHorizontal: 24,
        minHeight: '80%',
        borderRadius: 12,
        elevation: 5,
    },
});
export default HardwareResponse