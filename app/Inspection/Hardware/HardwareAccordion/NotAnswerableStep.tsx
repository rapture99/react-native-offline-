import { ResponseFormData } from '@/utils/types/FormDataTypes';
import React, { useCallback } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Button, Checkbox, Divider, Text, TextInput } from 'react-native-paper';
import { heightPercentageToDP, widthPercentageToDP } from 'react-native-responsive-screen';

interface NotAnswerableStepProps {
    options: string[];
    setOpenHardwareSheet: React.Dispatch<React.SetStateAction<boolean>>;
    responseFormData: ResponseFormData;
    setResponseFormData: React.Dispatch<React.SetStateAction<ResponseFormData>>;
}

const NotAnswerableStep: React.FC<NotAnswerableStepProps> = ({
    options,
    setOpenHardwareSheet,
    responseFormData,
    setResponseFormData,
}) => {
    const handleNatureChange = useCallback((value: string) => {
        setResponseFormData((prev) => ({
            ...prev,
            hardwareNOC: value,
            hardwareNAComment: value === "Other" ? prev.hardwareNAComment : "", // Clear if not Other
        }));
    }, [setResponseFormData]);



    return (
        <View style={styles.card}>
            <Text style={{ fontSize: heightPercentageToDP(2.5) }}>Hardware Not Answerable</Text>
            <Divider />
            <Text style={styles.subtitle}>  Select the most accurate nature of concern. You can add a brief reason below.</Text>

            {options.map((item, index) => (
                <TouchableOpacity
                    key={item + index}
                    onPress={() => handleNatureChange(item)}
                    style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' }}
                >
                    <Checkbox
                        status={responseFormData.hardwareNOC === item ? 'checked' : 'unchecked'}
                        color='#3194a0'
                    />
                    <Text style={{ fontSize: heightPercentageToDP(1.4) }}>{item}</Text>
                </TouchableOpacity>
            ))}
            {responseFormData.hardwareNOC === "Other-Text" && (
                <View>
                    <Text style={styles.subtitle}>
                        Reason
                    </Text>
                    <TextInput
                        value={responseFormData.hardwareNAComment}
                        onChangeText={(txt) =>
                            setResponseFormData((prev) => ({
                                ...prev,
                                hardwareNAComment: txt,
                            }))
                        }>

                    </TextInput>

                </View>

            )}
            <View style={{ width: widthPercentageToDP('80%'), alignItems: 'center', }}>
                <Button

                    mode={"contained"}
                    onPress={() => setOpenHardwareSheet(false)}
                    style={{
                        margin: heightPercentageToDP(0.5),
                        borderRadius: 8,
                        borderWidth: 1,
                        borderColor: "#ccc",
                        width: widthPercentageToDP('40%'),
                        padding: heightPercentageToDP(0.5)
                    }}
                    labelStyle={{
                        fontSize: heightPercentageToDP('1.4%'),
                        fontWeight: "700",
                        color: "#fff",
                    }}
                    buttonColor={"#3194a0"} // active bg
                >
                    Submit
                </Button>



            </View>
        </View>
    )
}
const styles = StyleSheet.create({

    card: {
        marginVertical: heightPercentageToDP(2),
        marginHorizontal: widthPercentageToDP(2),
        borderRadius: 12,
        gap: heightPercentageToDP(1.5)
    },
    subtitle: {
        color: '#6b7280',
        marginBottom: 12,
        fontSize: heightPercentageToDP(1.3)
    },
});

export default NotAnswerableStep