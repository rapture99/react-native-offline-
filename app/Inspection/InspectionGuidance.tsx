import React, { useState } from 'react';
import { View } from 'react-native';
import { List } from 'react-native-paper';
type InspectionGuidanceProp = {
    inspectionGuidance: any;
    expectedEvidence: any;
    inspectorActions: any;
    negativeObservationGrounds: any;
    ExtraComponent?: React.ReactNode
};
const InspectionGuidance = ({
    inspectionGuidance,
    expectedEvidence,
    inspectorActions,
    negativeObservationGrounds,
    ExtraComponent
}: InspectionGuidanceProp) => {
    const [expandedKeys, setExpandedKeys] = useState<Record<string, boolean>>({});

    const handlePress = (key: string) => {
        setExpandedKeys(prev => ({
            ...prev,
            [key]: !prev[key], // toggle this section only
        }));
    };
    const sections = [
        {
            key: "guidance",
            label: "Inspection Guidance",
            content: inspectionGuidance,
            fallback: "No Inspection Guidance found for this question",
        },
        {
            key: "evidence",
            label: "Expected Evidence",
            content: expectedEvidence,
            fallback: "No Expected Evidence data found for this question",
        },
        {
            key: "actions",
            label: "Suggested Inspector Actions",
            content: inspectorActions,
            fallback: "No Suggested Inspector Actions found for this question",
        },
        {
            key: "negative",
            label: "Potential Grounds for Negative Observation",
            content: negativeObservationGrounds,
            fallback:
                "No Potential Grounds for a Negative Observation found for this question",
        },
    ];
    return (
        <View style={{ gap: 2 }}>
            <List.Section >
                {sections.map((item, index) => (
                    <View style={{ gap: 2 }}>
                        <List.Accordion
                            key={index}
                            title={item.label}
                            expanded={!!expandedKeys[item.key]}
                            onPress={() => handlePress(item.key)}
                        >
                            <List.Item
                                title={item.content ? String(item.content) : item.fallback}
                            />
                        </List.Accordion>
                    </View>
                ))}
            </List.Section>
            <View style={{ marginTop: 20 }}>
                {ExtraComponent}
            </View>
        </View>
    );
}

export default InspectionGuidance