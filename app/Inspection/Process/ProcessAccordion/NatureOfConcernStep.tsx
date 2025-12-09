import ImageUploader from '@/components/ImageUploader';
import React, { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { HelperText, Text, TextInput } from 'react-native-paper';
import RadioList from '../../Hardware/HardwareAccordion/RadioList';

interface NatureOfConcernStepProps {
    options: string[];
    setProcessObservationValues: (value: any) => void;
    processObservationValues: any;
}
const NatureOfConcernStep: React.FC<NatureOfConcernStepProps> = ({ options, setProcessObservationValues, processObservationValues }) => {
    const handleNatureChange = useCallback((value: string,) => {
        setProcessObservationValues((prev: any) => ({ ...prev, selectedConcern: value }));
    }, [setProcessObservationValues]);

    const handleCommentChange = useCallback((value: string,) => {
        setProcessObservationValues((prev: any) => ({ ...prev, comment: value }));
    }, [setProcessObservationValues]);
    const handleAttachmentChange = (files: any) => {
        setProcessObservationValues((prev: any) => ({ ...prev, attachments: files }));
    };
    return (
        <View style={styles.card}>
            <Text variant="bodySmall" style={styles.subtitle}>
                Select the most accurate nature of concern. You can add a brief reason below.
            </Text>
            <RadioList options={options} onChange={handleNatureChange} />
            <View style={{ marginTop: 10 }}>
                <Text variant="bodySmall" style={styles.subtitle}>
                    Observation Comment
                </Text>
                <TextInput
                    error={processObservationValues.selectedConcern === "Other-Text" && !processObservationValues.comment.trim()}
                    value={processObservationValues.comment}
                    onChangeText={(text) => handleCommentChange(text)
                    }>

                </TextInput>
                <HelperText type="error" visible={processObservationValues.selectedConcern === "Other-Text"}>
                    Comment is required for 'Other - provide reason'
                </HelperText>
            </View>
            <ImageUploader value={processObservationValues.attachments} onChange={(file) => handleAttachmentChange(file)} />

        </View>
    )
}


const styles = StyleSheet.create({
    card: {
        margin: 10,
        borderRadius: 12,
        gap: 10
    },
    title: {
        marginBottom: 4,
    },
    subtitle: {
        color: '#6b7280',
        marginBottom: 12,
    },
    section: {
        gap: 8,
        marginTop: 6,
    },
    divider: {
        marginVertical: 12,
        opacity: 0.75,
    },
    label: {
        marginBottom: 4,
    },
    input: {
        borderRadius: 10,
    },
    inputContent: {
        minHeight: 96,
    },
    helper: {
        color: '#6b7280',
    },
    error: {
        color: '#dc2626',
    },
    selectedPill: {
        color: '#374151',
    },
    selectedValue: {
        color: '#3194a0', // your brand color
        fontWeight: '700',
    },
    hint: {
        color: '#9ca3af',
    },
});
export default NatureOfConcernStep