import React, { useState } from 'react';
import { View } from 'react-native';
import { List } from 'react-native-paper';

type InspectionPracticalProp = {
    hardwareGuidance: string | null;
    processGuidance: string | null;
    humanGuidance: string | null;
    tmsaGuidance: string | null;
    ExtraComponent?: React.ReactNode
};

const InspectionPractical = ({
    hardwareGuidance,
    processGuidance,
    humanGuidance,
    tmsaGuidance,
    ExtraComponent
}: InspectionPracticalProp) => {
    // Track expanded state per section key
    const [expandedKeys, setExpandedKeys] = useState<Record<string, boolean>>({});

    const handlePress = (key: string) => {
        setExpandedKeys(prev => ({
            ...prev,
            [key]: !prev[key], // toggle this section only
        }));
    };

    const sections = [
        { key: "hardwareGuidance", label: "Hardware Guidance", content: hardwareGuidance, fallback: "No Hardware Guidance found for this question" },
        { key: "processGuidance", label: "Process Evidence", content: processGuidance, fallback: "No Process Evidence data found for this question" },
        { key: "humanGuidance", label: "Human Guidance", content: humanGuidance, fallback: "No Human Guidance found for this question" },
        { key: "tmsaGuidance", label: "TMSA Guidance", content: tmsaGuidance, fallback: "No TMSA Guidance found for this question" },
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
};

export default InspectionPractical;
