import React, { useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { RadioButton, Text } from "react-native-paper";

interface RadioListProps {
    options: string[];
    onChange: (value: any) => void;
}

const RadioList: React.FC<RadioListProps> = ({ options, onChange }) => {
    const [selectedValue, setSelectedValue] = useState<string>('');
    const handleChange = (value: string) => {
        setSelectedValue(value); // Update the selected value
        onChange(value)
    };
    return (
        <View style={styles.container}>
            <RadioButton.Group onValueChange={handleChange} value={selectedValue}>

                <View style={{ gap: 8 }}>
                    {options.map((opt, i) => (
                        <TouchableOpacity
                            key={opt + i}
                            onPress={() => handleChange(opt)}
                            style={{ flexDirection: 'row', alignItems: 'center' }}
                        >
                            <RadioButton value={opt} />
                            <Text>{opt}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </RadioButton.Group>
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    itemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 5,
    },
    label: {
        fontSize: 16,
    },
    text: {
        marginLeft: 8,  // To add space between the radio button and the text
        fontSize: 16,
    },
});
export default RadioList