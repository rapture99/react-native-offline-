// ReusableDialog.tsx
import { deleteVesselInspectionLocally } from "@/app/db/inspections.repo";
import { useSQLiteContext } from "expo-sqlite";
import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Button, Dialog, Icon, Portal, Text, TextInput } from "react-native-paper";
import { widthPercentageToDP as wp } from "react-native-responsive-screen";
type Props = {
    visible: boolean;
    onDismiss: () => void;
    title?: string;
    children?: React.ReactNode;
    setOpenEditModal: (arg0: boolean) => void;
    currentInspection: any
    refetch: () => void;
};


export default function ReusableDialog({ visible, onDismiss, title, children, currentInspection, setOpenEditModal, refetch }: Props) {
    const [place, setPlace] = useState('');
    const [inspectionName, setInspectionName] = useState('');
    const [remarks, setRemarks] = useState('');
    const [inspectorNames, setInspectorNames] = useState<string[]>([]);
    const [date, setDate] = useState<Date | undefined>(undefined);
    const [openCalendar, setOpenCalendar] = useState(false);
    const sqlite = useSQLiteContext()

    useEffect(() => {
        if (currentInspection) {
            setPlace(currentInspection?.placeOfInspection);
            setInspectionName(currentInspection?.inspectionName);
            setRemarks(currentInspection?.checklistRemark);
            try {
                const names = JSON.parse(currentInspection.inspectorNames || '[]');
                setInspectorNames(Array.isArray(names) && names.length > 0 ? names : ['']);
            } catch {
                setInspectorNames(['']); // fallback to one empty input
            }
        }
    }, [currentInspection])

    const handleInspectorNameChange = (text: string, index: number) => {
        const updated = [...inspectorNames];
        updated[index] = text;
        setInspectorNames(updated);
    };

    const addInspector = () => setInspectorNames([...inspectorNames, ""]);
    const removeInspector = (index: number) =>
        setInspectorNames(inspectorNames.filter((_, i) => i !== index));

    const deleteVesselInspection = async () => {
        const res = await deleteVesselInspectionLocally(currentInspection.inspectionId, sqlite)
        if (!res?.success) {
            throw new Error(res.error);
        }
        refetch()
        setOpenEditModal(false)
    }

    const EditInspection = () => {
        // const createInspectionMutation = useMutation({
        //     mutationFn: async () => {

        const data = {
            dateOfInspection: date,
            placeOfInspection: place,
            inspectorNames: inspectorNames,
            checklistRemark: remarks,
            inspectionName: inspectionName,
        };

        //  return await CreateNewVesselInspectionLocally(data, sqlite);
        //  },
        // onSuccess: () => router.replace('/Dashboard/MainDashboard'),
        // onError: (err) => console.error("Create inspection failed", err),
        //  });

    }
    console.log(inspectorNames);

    return (
        <Portal>
            <Dialog visible={visible} onDismiss={onDismiss}>
                {title && <Dialog.Title>{title === 'edit' ? 'Edit Inspection' : 'Delete Inspection'}</Dialog.Title>}
                <Dialog.Content>
                    {title === 'edit' ?
                        <ScrollView contentContainerStyle={styles.container}>
                            {/* Date & Place */}
                            <View style={styles.row}>
                                <View style={styles.halfWidth}>
                                    <Text>Name of Inspection</Text>
                                    <TextInput
                                        mode="outlined"
                                        placeholder="Place"
                                        value={inspectionName}
                                        onChangeText={setInspectionName}
                                        style={styles.input}
                                    />

                                </View>

                                <View style={styles.halfWidth}>
                                    <Text>Place of Inspection</Text>
                                    <TextInput
                                        mode="outlined"
                                        placeholder="Place"
                                        value={place}
                                        onChangeText={setPlace}
                                        style={styles.input}
                                    />

                                </View>
                            </View>

                            {/* Inspectors */}
                            <Text style={styles.label}>Name(s) of Inspector</Text>
                            {/* {inspectorNames.map((name, index) => (
                                <View key={index} style={styles.inspectorRow}>
                                    <TextInput
                                        mode="outlined"
                                        placeholder={`Inspector ${index + 1}`}
                                        value={name}
                                        onChangeText={(text) => handleInspectorNameChange(text, index)}
                                        style={styles.inspectorInput}
                                    />
                                    {index === 0 ? (
                                        <Button

                                            mode="contained"
                                            onPress={addInspector}
                                            style={styles.iconButton}
                                        >
                                            <Icon source="account-plus"
                                                color="white"
                                                size={14}></Icon>
                                        </Button>
                                    ) : (
                                        <Button
                                            mode="contained"
                                            onPress={() => removeInspector(index)}
                                            style={[styles.iconButton, { backgroundColor: '#d32f2f' }]}
                                        >
                                            <Icon source="account-minus"
                                                color="white"
                                                size={14}></Icon>
                                        </Button>
                                    )}
                                </View>
                            ))} */}

                            {(inspectorNames.length > 0 ? inspectorNames : [""]).map((name, index) => (
                                <View key={index} style={styles.inspectorRow}>
                                    <TextInput
                                        mode="outlined"
                                        placeholder={`Inspector ${index + 1}`}
                                        value={name}
                                        onChangeText={(text) => handleInspectorNameChange(text, index)}
                                        style={styles.inspectorInput}
                                    />
                                    {index === 0 ? (
                                        <Button
                                            mode="contained"
                                            onPress={addInspector}
                                            style={styles.iconButton}
                                        >
                                            <Icon source="account-plus" color="white" size={14} />
                                        </Button>
                                    ) : (
                                        <Button
                                            mode="contained"
                                            onPress={() => removeInspector(index)}
                                            style={[styles.iconButton, { backgroundColor: '#d32f2f' }]}
                                        >
                                            <Icon source="account-minus" color="white" size={14} />
                                        </Button>
                                    )}
                                </View>
                            ))}

                            <Text style={styles.label}>Remarks(Optional)</Text>
                            <TextInput
                                mode="outlined"
                                multiline
                                numberOfLines={4}
                                placeholder="Enter remarks"
                                value={remarks}
                                onChangeText={setRemarks}
                                style={styles.textArea}
                            />
                        </ScrollView> :
                        <View> <Text variant="bodyMedium"> Are you sure you want to delete this inspection ?</Text></View>}
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 10 }}>
                        <Button mode='outlined' onPress={() => setOpenEditModal(false)} > close</Button>
                        <Button style={{ width: 100, backgroundColor: '#3194a0' }} textColor='#fff'
                            onPress={() => title === 'edit' ? EditInspection() : deleteVesselInspection()

                            }
                        >
                            <Text style={{ color: '#fff' }}>{title === 'edit' ? 'Edit' : 'Delete'}</Text></Button>
                    </View>
                </Dialog.Content>

            </Dialog>
        </Portal>
    );

}
const styles = StyleSheet.create({
    container: {
        padding: 16,
        gap: 16, // optional, spacing between sections
    },
    row: {
        width: wp('100%'),
        flexDirection: 'row',
        gap: 16,
    },
    halfWidth: {
        width: wp('40%'),
    },
    input: {
        marginTop: 8,
    },
    dateButton: {
        marginTop: 8,
        justifyContent: 'center',
    },
    label: {
        marginTop: 16,
        marginBottom: 8,
        fontWeight: 'bold',
    },
    inspectorRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
        gap: 8,
    },
    inspectorInput: {
        flex: 1,
    },
    iconButton: {
        width: 50,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 0,
        backgroundColor: '#3194a0'
    },
    textArea: {
        backgroundColor: '#f2f2f2',
    },


});