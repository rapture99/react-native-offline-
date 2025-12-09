import ImageUploader from '@/components/ImageUploader';
import React, { useCallback, useMemo, useState } from 'react';
import { FlatList, TextInput, TouchableOpacity, View } from 'react-native';
import { HelperText, RadioButton, Text } from 'react-native-paper';
interface HumanAccordionProps {
    selectedOption: string;
    humanObservationValues: any;
    setHumanObservationValues: React.Dispatch<React.SetStateAction<any>>;
}
const HumanAccordion = ({
    selectedOption,
    humanObservationValues,
    setHumanObservationValues,
}: HumanAccordionProps) => {
    const [selectedValue, setSelectedValue] = useState("");

    const rankOptions = useMemo(() => ({
        negative: [
            "1. Recognition of Safety criticality of the task or associated steps",
            "2. Custom and practice surrounding use of procedures",
            "3. Procedures accessible, helpful, understood and accurate for task",
            "4. Team dynamics, communications and coordination with others",
            "5. Evidence of stress, workload, fatigue, time constraints",
            "6. Factors such as morale, motivation, nervousness",
            "7. Workplace ergonomics incl. signage, tools, layout, space, noise, light, heat, etc.",
            "9. Opportunity to learn or practice",
            "10. Not Identified",
        ],
        positive: [
            "1. Recognition of Safety criticality of the task or associated steps",
            "2. Custom and practice surrounding use of procedures",
            "3. Procedures accessible, helpful, understood and accurate for task",
            "4. Team dynamics, communications and coordination with others",
            "5. Evidence of stress, workload, fatigue, time constraints",
            "6. Factors such as morale, motivation, nervousness",
            "7. Workplace ergonomics incl. signage, tools, layout, space, noise, light, heat, etc.",
            "8. Human-Machine Interface (E.g.: Controls, Alarms, etc.)",
            "9. Opportunity to learn or practice",
        ],
    }), []);

    const handleSelectNode = useCallback((label: string) => {
        setSelectedValue(label);
        setHumanObservationValues((prev: any) => ({ ...prev, pifOption: label }));
    }, [setHumanObservationValues]);

    const renderOption = ({ item, index }: { item: string; index: number }) => (
        <View style={{ width: "100%", alignItems: "flex-start", marginBottom: 10 }}>
            <View style={{ alignItems: "center", gap: 4, flexWrap: "wrap" }}>
                <TouchableOpacity
                    key={index}
                    onPress={() => setHumanObservationValues((prev: any) => ({ ...prev, pifOption: item }))}
                    style={{ flexDirection: 'row', alignItems: 'center' }}
                >
                    <RadioButton value={item} />
                    <Text >
                        {item}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    const handleAttachmentChange = (files: any) => {
        setHumanObservationValues((prev: any) => ({ ...prev, attachments: files }));
    };

    const isNegative = selectedOption === "Not As Expected";
    const isPositive = selectedOption === "Largely As Expected";


    return (
        <View>
            {(isNegative || isPositive) && (
                <>
                    <RadioButton.Group
                        aria-labelledby="Select one item"
                        value={humanObservationValues.pifOption}
                        onValueChange={handleSelectNode}

                    >
                        <FlatList
                            scrollEnabled={false}
                            data={isNegative ? rankOptions.negative : rankOptions.positive}
                            keyExtractor={(item, index) => `neg-${item}-${index}`}
                            renderItem={renderOption}
                        />
                    </RadioButton.Group>
                </>
            )}
            <View style={{ padding: 16 }}>
                <View>
                    <Text>Reason</Text>
                    <TextInput value={humanObservationValues.pifComment}
                        onChangeText={(text) =>
                            setHumanObservationValues((prev: any) => ({
                                ...prev,
                                pifComment: text,
                            }))
                        } />
                    <HelperText type="error" visible={humanObservationValues.selectedConcern === "Other-Text"}>
                        Comment is required for 'Other - provide reason'
                    </HelperText>
                </View>

            </View>
            <ImageUploader value={humanObservationValues.attachments} onChange={(file) => handleAttachmentChange(file)} />
        </View>
    )
}

export default HumanAccordion