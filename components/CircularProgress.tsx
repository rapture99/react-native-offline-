import React from "react";
import { StyleSheet, View } from "react-native";
import { Text } from 'react-native-paper';
import { Circle, Svg } from "react-native-svg";
interface CircularProgressProps {
    progress: number; // 0–100
    totalQuestions: number;
    completedQuestions: number;
}

const CircularProgress: React.FC<CircularProgressProps> = ({
    progress, totalQuestions, completedQuestions

}) => {
    const radius = (150 - 8) / 2;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (progress / 150) * circumference;

    return (
        <>
            <View style={{
                alignItems: "center", justifyContent: "center",
                width: 150, height: 150,
            }} >
                <Svg width={150} height={150}>
                    {/* Background Circle */}
                    <Circle
                        stroke={'#ffffffff'}
                        fill="none"
                        cx={150 / 2}
                        cy={150 / 2}
                        r={radius}
                        strokeWidth={8}
                    />
                    {/* Progress Circle */}
                    <Circle
                        stroke={"#3194a0"}
                        fill="none"
                        cx={150 / 2}
                        cy={150 / 2}
                        r={radius}
                        strokeWidth={8}
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        rotation="-90"
                        origin={`${150 / 2}, ${150 / 2}`}
                    />
                </Svg>
                {/* Center Text */}
                <Text >
                    {completedQuestions} / {totalQuestions}
                </Text>
            </View >
            <Text
                style={{
                    color: "#ffffffff",
                    fontWeight: "700"
                }}

            >
                {`${Math.round(progress)}%`}
            </Text>
            <Text style={{
                color: "#ffffffff",
                fontWeight: "700",
            }}
            >Completed</Text>
        </>
    );
};
const styles = StyleSheet.create({
    //     style={{
    //     position: "absolute",
    //     color: {
    //         "#ffffffff",
    //         fontWeight: "700",
    //         size: "$8",
    //     }
    // }
})
export default CircularProgress;
