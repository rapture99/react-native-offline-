import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { BlurView } from "expo-blur";
import React, { useMemo } from "react";
import { StyleSheet, TouchableOpacity, View, useWindowDimensions } from "react-native";
import { Text } from "react-native-paper";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "react-native-responsive-screen";

const { width: screenWidth } = useWindowDimensions();
const tabBarWidth = screenWidth * 0.8;

const TabBar = ({ state, descriptors, navigation }: BottomTabBarProps) => {

    const numberOfTabs = state.routes.length;

    return (
        <View style={[styles.container]}>
            <View style={styles.tabBar}>
                <BlurView intensity={20} tint="prominent" style={StyleSheet.absoluteFillObject} />
                <View style={styles.tabs}>
                    {state.routes.map((route, index) => {
                        const { options } = descriptors[route.key];
                        const label = options.tabBarLabel ?? options.title ?? route.name;
                        const isFocused = state.index === index;

                        const onPress = () => {
                            const event = navigation.emit({
                                type: "tabPress",
                                target: route.key,
                                canPreventDefault: true,
                            });
                            if (!isFocused && !event.defaultPrevented) {
                                navigation.navigate(route.name);
                            }
                        };

                        const iconElement = useMemo(
                            () =>
                                options.tabBarIcon?.({
                                    focused: isFocused,
                                    color: "white",
                                    size: isFocused ? hp(1.5) : hp(2),
                                }),
                            [isFocused]
                        );

                        return (
                            <TouchableOpacity
                                key={route.key}
                                style={[
                                    styles.tabButton,
                                    {
                                        width: tabBarWidth / numberOfTabs, // Using number value for width
                                        backgroundColor: isFocused ? "rgba(255, 255, 255, 0.21)" : "transparent",
                                    },
                                ]}
                                onPress={onPress}
                            >
                                <View style={styles.iconLabelContainer}>
                                    {iconElement}
                                    <Text style={[styles.tabLabel, { fontWeight: isFocused ? "700" : "500" }]} >
                                        {route.name}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: "center",
        width: wp('100%')
    },
    tabBar: {
        width: tabBarWidth,
        height: hp('6%'),
        borderRadius: 9999,
        overflow: "hidden",
        backgroundColor: "rgba(49, 149, 160, 0.91)",
    },
    tabs: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        height: "100%",
        backgroundColor: "rgba(49, 149, 160, 0.91)",
    },
    tabButton: {
        height: "90%",
        paddingVertical: 10,
        paddingHorizontal: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",

    },
    iconLabelContainer: {
        flexDirection: "row",
        alignItems: "center",
    },
    tabLabel: {
        color: "white",
        fontSize: 14,
        marginLeft: 8,
    },
});

export default React.memo(TabBar);
