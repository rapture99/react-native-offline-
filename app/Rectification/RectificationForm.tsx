import { useInspection } from '@/contexts/InspectionContext';
import { postRectificationData } from '@/services/SireService';
import React, { useState } from 'react';
import { Dimensions, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Button, Card, Divider, Modal, Portal, RadioButton, Snackbar, Text, TextInput, useTheme } from 'react-native-paper';
interface RectificationFormProps {
    observation: any;
    setSelectedObservation: React.Dispatch<React.SetStateAction<any>>;
}
const RectificationForm = ({ observation, setSelectedObservation }: RectificationFormProps) => {
    const theme = useTheme();
    const textColor = theme.dark ? 'white' : 'black';
    const [formDisabled, setFormDisabled] = useState(observation.ObservationValue === 'Closed');
    const [images, setImages] = useState<string[]>([]);
    const [rectificationValues, setRectificationValues] = useState({
        responseFindings: observation.responseFindings,
        responseActionTaken: observation.responseActionTaken,
        responseCorrectiveAction: observation.responseCorrectiveAction,
        responseRootCauses: observation.responseRootCauses,
        responsePreventiveAction: observation.responsePreventiveAction,
        responseDateOfCompletion: observation.responseDateOfCompletion,
        ObservationValue: observation.ObservationValue,
        observationType: observation.observationType
    });
    const [snackbarVisible, setSnackbarVisible] = useState(false);
    const [snackbarMsg, setSnackbarMsg] = useState("");
    const [fullscreenImage, setFullscreenImage] = useState<boolean | null>(null);
    const MAX_CARD_BODY = Math.round(Dimensions.get('window').height * 0.55);
    const onChangeText = (text: string, field: string) => {
        setRectificationValues((prev) => ({
            ...prev,
            [field]: text,
        }));
    };

    const handleSubmit = async () => {
        try {
            const payload = {
                ...rectificationValues,
                attachments: images,
                observationId: observation?.id,
                questionNo: observation?.questionNo,
                inspectionId: currentInspection?.inspectionId
            };
            const response = await postRectificationData(payload, [])
            if (!response || response.success === false || !response.data) {
                console.log('[rectification:online] bad response:', response);
                setSnackbarMsg(response.message || "Something went wrong");
                setSnackbarVisible(true);
            }
            if (response.success) setSelectedObservation(null);
        }
        catch (error) {
            setSnackbarMsg("Something went wrong");
            setSnackbarVisible(true);
        }
    };

    const { currentInspection } = useInspection()
    return (
        <>
            <Card style={{ marginHorizontal: 12, marginVertical: 8, borderRadius: 12, elevation: 2 }}>
                <Card.Content style={{ paddingHorizontal: 8 }}>
                    <View style={{ width: '100%' }}>
                        <View style={[styles.col]}>
                            <Text variant="titleMedium" style={styles.semibold}>
                                {observation.selectedOption || 'No Option'}
                            </Text>
                            <Text variant="bodyMedium">
                                {observation.selectedConcern}
                            </Text>
                            <ScrollView horizontal style={styles.imageScroller}>
                                <View style={styles.rowGap}>
                                    <TouchableOpacity
                                        onPress={() => setFullscreenImage(true)}
                                        style={styles.thumbWrap}
                                        activeOpacity={0.8}
                                    >
                                        <Image
                                            source={require('@/assets/images/favicon.png')}
                                            style={styles.thumb}
                                        />
                                    </TouchableOpacity>
                                </View>
                            </ScrollView>
                            <Text variant="bodyMedium" style={{ color: '#3194a0' }}>
                                Remarks: {observation.Remark || observation.comment}
                            </Text>
                        </View>

                        <Divider />

                        <KeyboardAvoidingView

                            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                        >
                            <View style={{ maxHeight: MAX_CARD_BODY }}>
                                <ScrollView
                                    contentContainerStyle={styles.scrollContainer}
                                    showsVerticalScrollIndicator={false}
                                >
                                    {[
                                        { label: 'Findings', field: 'responseFindings' },
                                        { label: 'Immediate Corrective Action Taken', field: 'responseActionTaken' },
                                        { label: 'Long Term Corrective Actions', field: 'responseCorrectiveAction' },
                                        { label: 'Root causes', field: 'responseRootCauses' },
                                        { label: 'Preventive Actions', field: 'responsePreventiveAction' },
                                    ].map(({ label, field }) => (
                                        <View key={field} style={styles.inputWrapper}>
                                            <Text style={{ color: textColor }}>{label}</Text>
                                            <TextInput
                                                editable={!formDisabled}
                                                multiline
                                                numberOfLines={4}
                                                maxLength={1000}
                                                onChangeText={(text) => onChangeText(text, field)}
                                                value={rectificationValues[field as keyof typeof rectificationValues]}
                                                style={[
                                                    styles.textArea,
                                                    { color: textColor, borderColor: '#3194a0' },
                                                ]}
                                            />
                                        </View>
                                    ))}

                                    <View style={[styles.inputWrapper, { flex: 1 }]}>
                                        <Text style={{ color: textColor }}>Observation Status</Text>
                                        <RadioButton.Group
                                            onValueChange={(val) => onChangeText(val, 'ObservationValue')}
                                            value={rectificationValues.ObservationValue}
                                        >
                                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
                                                <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 16 }}>
                                                    <RadioButton value="open" disabled={formDisabled} />
                                                    <Text>Open</Text>
                                                </View>
                                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                                    <RadioButton value="closed" disabled={formDisabled} />
                                                    <Text>Closed</Text>
                                                </View>
                                            </View>
                                        </RadioButton.Group>
                                    </View>

                                    <View style={styles.inputWrapper}>
                                        <Text style={{ color: textColor }}>Date of Completion</Text>
                                        <TextInput
                                            editable={!formDisabled}
                                            value={rectificationValues.responseDateOfCompletion}
                                            onChangeText={(text) => onChangeText(text, 'responseDateOfCompletion')}
                                            style={[styles.textArea, { width: 300, color: textColor }]}
                                        />
                                    </View>

                                    <View style={{ width: '100%', flexDirection: 'row', gap: 4, justifyContent: 'center', paddingVertical: 15 }}>
                                        <Button
                                            style={{ borderWidth: 1, borderColor: '#3194a0', width: '30%' }}
                                            onPress={() => setSelectedObservation(null)}
                                        >
                                            <Text style={{ color: '#3194a0' }}>Back</Text>
                                        </Button>
                                        <Button
                                            style={{ borderWidth: 1, backgroundColor: '#3194a0', width: '30%' }}
                                            onPress={() => { handleSubmit(); }}
                                        >
                                            <Text style={{ color: '#ffffffff' }}>Save</Text>
                                        </Button>
                                    </View>
                                </ScrollView>
                            </View>
                        </KeyboardAvoidingView>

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
                    </View>
                </Card.Content>
            </Card>
            <Snackbar
                visible={snackbarVisible}
                onDismiss={() => setSnackbarVisible(false)}
                duration={3000}
                action={{
                    label: "Close",
                    onPress: () => (setSnackbarVisible(false)),
                }}
            >
                {snackbarMsg}
            </Snackbar>
        </>

    )
}
const styles = StyleSheet.create({
    scrollContainer: {
        paddingVertical: 20,
        paddingBottom: 10, // Ensure bottom spacing for buttons
    },
    inputWrapper: {
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    textArea: {
        padding: 10,
        borderWidth: 1,
        borderRadius: 5,
        marginTop: 8,
    },
    semibold: { fontWeight: '600' },
    col: { width: '100%', gap: 8 },
    imageScroller: { marginTop: 10 },
    rowGap: { flexDirection: 'row', gap: 12 },
    thumbWrap: { borderRadius: 12, overflow: 'hidden' },
    thumb: { width: 120, height: 120, borderRadius: 12 },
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
export default RectificationForm