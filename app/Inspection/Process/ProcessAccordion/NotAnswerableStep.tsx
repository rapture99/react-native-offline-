import { ResponseFormData } from '@/utils/types/FormDataTypes';
import React, { useCallback } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { Checkbox, Text } from 'react-native-paper';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
interface NotAnswerableStepProps {
    options: string[];
    setOpenProcessSheet: React.Dispatch<React.SetStateAction<boolean>>;
    responseFormData: any;
    setResponseFormData: React.Dispatch<React.SetStateAction<ResponseFormData>>
}
const NotAnswerableStep: React.FC<NotAnswerableStepProps> = ({ options, setOpenProcessSheet, responseFormData, setResponseFormData }) => {
    console.log(responseFormData);

    const handleNatureChange = useCallback((value: string) => {
        setResponseFormData((prev) => ({
            ...prev,
            processNOC: value,
            processNAComment: value === "Other" ? prev.processNAComment : "", // Clear if not Other
        }));
    }, [setResponseFormData]);
    return (
        <View style={styles.card}>
            {/* <Text style={{ fontSize: hp(2.5) }}>Process Not Answerable</Text>
            <Divider /> */}

            <Text style={styles.subtitle}>
                Select the most accurate nature of concern. You can add a brief reason below.
            </Text>
            {options.map((item, index) => (

                <TouchableOpacity
                    key={item + index}
                    onPress={() => handleNatureChange(item)}
                    style={{ flexDirection: 'row', alignItems: 'center' }}
                >
                    <Checkbox
                        status={responseFormData.processNOC === item ? 'checked' : 'unchecked'}
                        color='#3194a0'
                    />
                    <Text style={{ fontSize: hp(1.4) }}>{item}</Text>
                </TouchableOpacity>
            ))}

            <View>
                <Text style={styles.subtitle}>
                    Observation Comment
                </Text>
                <TextInput
                    value={responseFormData.processNAComment}
                    onChangeText={(txt) =>
                        setResponseFormData((prev) => ({
                            ...prev,
                            processNAComment: txt,
                        }))
                    }>

                </TextInput>

            </View>


            {/* <View style={{ width: wp('80%'), alignItems: 'center', }}>
                <Button

                    mode={"contained"}
                    onPress={() => setOpenProcessSheet(false)}
                    style={{
                        margin: hp(0.5),
                        borderRadius: 8,
                        borderWidth: 1,
                        borderColor: "#ccc",
                        width: wp('40%'),
                        padding: hp(0.5)
                    }}
                    labelStyle={{
                        fontSize: hp('1.4%'),
                        fontWeight: "700",
                        color: "#fff",
                    }}
                    buttonColor={"#3194a0"} // active bg
                >
                    Submit
                </Button>
            </View> */}
        </View>

    )
}
const styles = StyleSheet.create({
    card: {
        marginVertical: hp(2),
        marginHorizontal: wp(2),
        borderRadius: 12,
        gap: hp(1.5)
    },
    subtitle: {
        color: '#6b7280',
        marginBottom: 12,
        fontSize: hp(1.3)
    },
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    label: {
        fontSize: 16,
        marginBottom: 10,
    },
});
export default NotAnswerableStep