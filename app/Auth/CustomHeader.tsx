import { useOnlineStatus } from '@/app/net/useOnlineStatus';
import { useDrawer } from '@/contexts/DrawerContext';
import { useThemeContext } from '@/contexts/ThemeContext';
import { useUser } from '@/contexts/UserContext';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Appbar, Divider, Icon, Menu, Switch, Text, useTheme } from 'react-native-paper';
import { widthPercentageToDP as wp } from "react-native-responsive-screen";
import { readLogs } from '../applog';
interface CustomHeaderProps {
    title: string;
    back?: boolean;
    children?: React.ReactNode;
}

const CustomHeader = ({ title }: CustomHeaderProps) => {
    const [isSwitchOn, setIsSwitchOn] = useState(false);
    const [visible, setVisible] = useState(false);
    const [statusVisible, setStatusVisible] = useState(false);
    const { theme, toggleTheme } = useThemeContext();
    const paperTheme = useTheme();
    const online = useOnlineStatus();
    const { drawerRef } = useDrawer();
    const { user, saveUser } = useUser();

    const isOnline = Boolean(
        online?.isConnected && online?.isInternetReachable && online?.isBackendReachable
    );

    // Track previous online value so we only show the banner when it CHANGES
    const prevOnlineRef = useRef<boolean | null>(true);
    const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const bootAtRef = useRef<number>(Date.now());
    const changeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const SUPPRESS_MS = 2500;
    const DEBOUNCE_MS = 250;
    useEffect(() => {
        const now = Date.now();

        // First render: just record and bail
        if (prevOnlineRef.current === null) {
            prevOnlineRef.current = isOnline;
            return;
        }

        // Suppress changes during initial boot window (avoids popup on navigation/remount)
        if (now - bootAtRef.current < SUPPRESS_MS) {
            prevOnlineRef.current = isOnline; // track without showing
            return;
        }

        // If no change, nothing to do
        if (prevOnlineRef.current === isOnline) return;

        // Debounce—wait a tick to ensure it persists
        if (changeTimeoutRef.current) clearTimeout(changeTimeoutRef.current);
        changeTimeoutRef.current = setTimeout(() => {
            // Show for 3s
            setStatusVisible(true);
            if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
            hideTimerRef.current = setTimeout(() => setStatusVisible(false), 3000);

            prevOnlineRef.current = isOnline;
        }, DEBOUNCE_MS);
    }, [isOnline]);

    useEffect(() => {
        return () => {
            if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
            if (changeTimeoutRef.current) clearTimeout(changeTimeoutRef.current);
        };
    }, []);

    const onToggleSwitch = () => { setIsSwitchOn((s) => !s); toggleTheme(); };
    const openDrawer = () => drawerRef.current?.openDrawer();
    const openMenu = () => setVisible(true);
    const closeMenu = () => setVisible(false);

    const handleLogOut = async () => {
        await saveUser(null);
        setVisible(false);
        router.navigate('/');
    };

    return (

        <View style={styles.container}>
            <Appbar.Header>
                <TouchableOpacity onPress={openDrawer} style={{ padding: 8 }}>
                    <Icon
                        source="format-align-justify"
                        size={24}
                        color={paperTheme.colors.onSurface} // valid theme color
                    />
                </TouchableOpacity>

                <Appbar.Content title={title} />

                <View style={styles.rightWrap}>
                    <Text>{user?.userId}</Text>
                    <Switch value={isSwitchOn} onValueChange={onToggleSwitch} />
                    {isOnline ? (
                        <Icon source="cloud-check" color="#2eb872" size={24} />
                    ) : (
                        <Icon source="wifi-strength-off-outline" color="#ff3b30" size={24} />
                    )}

                    <Menu
                        visible={visible}
                        onDismiss={closeMenu}
                        anchor={
                            <TouchableOpacity onPress={openMenu} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                                <Ionicons name="ellipsis-vertical-sharp" size={22} color={paperTheme.colors.onSurface} />
                            </TouchableOpacity>
                        }
                    >
                        <Menu.Item onPress={() => { router.navigate('/Inspection/DrizzleDbViewer') }} title="Item 1" />
                        <Menu.Item onPress={() => { readLogs() }} title="Item 2" />
                        <Divider />
                        <Menu.Item onPress={handleLogOut} title="Log out" />
                    </Menu>
                </View>
            </Appbar.Header>
            {statusVisible && (
                <View
                    style={[
                        styles.statusBanner,
                        { backgroundColor: isOnline ? '#2eb872' : '#2928288a' },
                    ]}
                >
                    <Text style={styles.statusText}>
                        Switching to {isOnline ? 'Online' : 'Offline'} mode
                    </Text>
                </View>
            )}
        </View>


    );
};

const styles = StyleSheet.create({
    container: { backgroundColor: '#fff' },
    rightWrap: {
        width: wp('30%'),
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        alignItems: 'center',
    },
    statusBanner: {
        alignItems: 'center',
        justifyContent: 'center',

    },
    statusText: {
        color: '#fff',
        fontSize: wp('1%'),
        fontWeight: '600',
    },
});

export default CustomHeader;
