import { useUser } from '@/contexts/UserContext';
import { fetchUserPayloadData, login } from '@/services/AuthService';
import * as Application from 'expo-application';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import React, { useEffect, useState } from 'react';
import { Keyboard, Platform, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Button, Snackbar, Switch, Text, TextInput } from 'react-native-paper';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { ensureTables } from '../sync/DemoSync';

const Login = ({ navigation }: any) => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(true);
    const [secure, setSecure] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [errorText, setErrorText] = useState<string | null>(null);
    const [snackbarVisible, setSnackbarVisible] = useState(false);
    const sqlite = useSQLiteContext();
    const { user, saveUser } = useUser();
    const showError = (msg: string) => {
        setErrorText(msg);
        setSnackbarVisible(true);
    };




    useEffect(() => {
        if (sqlite) {
            ensureTables(true, sqlite);  // Call ensureTables function to ensure tables are present
        }
    }, [sqlite]);
    const handleSubmit = async () => {
        if (submitting) return; // prevent double taps
        Keyboard.dismiss();
        setErrorText(null);
        if (!username.trim() || !password.trim()) {
            return showError('Username and password are required.');
        }
        setSubmitting(true);
        try {
            const deviceInfo = {
                deviceName: Platform.OS,
                uuid: String(Application.getAndroidId() ?? "expo-device"), // ✅ correct field
                osVersion: String(Platform.Version ?? "unknown"),
                osName: Platform.OS,
            }

            const data = { username: 'master.etargus', password: 'Pass@12345', deviceInfo };
            const response = await login(data);
            console.log('login===', response);
            if (!response?.success) {
                throw new Error(response?.message || 'Invalid credentials.');
            }

            try {
                const res = await fetchUserPayloadData();
                if (!res?.success) throw new Error(res?.message || 'Failed to fetch user data.');

                await saveUser(res.data);
                router.navigate('/Dashboard/MainDashboard')

            } catch (err: any) {
                showError(err?.message || 'Could not load user data.');
            }

        } catch (e: any) {
            showError(e?.message || 'Network error. Please try again.');
        } finally {
            setSubmitting(false);
        }
    }
    return (
        <LinearGradient
            colors={["#3194a0", "#ffffff"]}
            style={styles.background}
        >
            <View style={styles.container}>
                {/* Transparent Card */}
                <View style={styles.card}>
                    <Text style={styles.heading}>Welcome back</Text>
                    <Text style={styles.subheading}>Sign in to continue</Text>

                    {/* Username */}
                    <TextInput
                        label="Username"
                        mode="flat"
                        placeholder="Enter your username"
                        value={username}
                        onChangeText={setUsername}
                        autoCapitalize="none"
                        autoCorrect={false}
                        style={styles.input}
                    />

                    {/* Password with eye toggle */}
                    <View style={styles.passwordRow}>
                        <TextInput
                            label="Password"
                            mode="flat"
                            value={password}
                            onChangeText={setPassword}
                            placeholder="Enter your password"
                            secureTextEntry={secure}
                            autoCapitalize="none"
                            right={secure ? <TextInput.Icon icon="eye" onPress={() => setSecure(!secure)} /> :
                                <TextInput.Icon icon="eye-off" onPress={() => setSecure(!secure)} />}
                            style={[styles.input, { flex: 1 }]}
                        />
                    </View>

                    {/* Remember me */}
                    <View style={styles.rememberRow}>
                        <Switch thumbColor={'#3194a0'} value={true} onValueChange={() => { }}></Switch>
                        <Text style={styles.rememberText}>Remember me</Text>
                    </View>

                    {/* Submit */}
                    <Button mode="contained" style={styles.button} onPress={handleSubmit} labelStyle={{ fontSize: hp('1.5%') }}
                        disabled={submitting}>
                        {submitting ? <ActivityIndicator color="#fff" /> : 'Sign in'}
                    </Button>
                </View>
                <Snackbar
                    visible={false}
                    onDismiss={() => { }}
                    action={{ label: "Close", onPress: () => { } }}
                >
                    Error message here
                </Snackbar>
            </View>

            <Snackbar
                visible={snackbarVisible}
                onDismiss={() => setSnackbarVisible(false)}
                duration={4000}
                action={{ label: "Close", onPress: () => setSnackbarVisible(false) }}
            >
                {errorText}
            </Snackbar>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
    },
    container: {
        flex: 1,
        justifyContent: 'center', // Centers children vertically
        alignItems: 'center', // Centers children horizontally
    },
    card: {
        width: wp('70%'), // Fixed width for the card

    },
    heading: {
        fontSize: hp('3%'),
        fontWeight: 'bold',
        textAlign: "center",
        marginVertical: 8,
        color: "#ffffffff",
        textShadowColor: '#000000ff',

        shadowOpacity: 100

    },
    subheading: {
        fontSize: hp('2%'),
        textAlign: "center",
        marginBottom: 20,
        color: "#ffffff",
        textShadowColor: '#0000006b',
        textShadowRadius: 0.5
    },
    input: {
        marginBottom: 15,
        borderBottomColor: "#3195a091",
        borderBottomWidth: StyleSheet.hairlineWidth,
        backgroundColor: '#ffffffc0'
    },
    passwordRow: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 16,
    },
    eyeIcon: {
        marginLeft: -8,
    },
    rememberRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 20,

    },
    rememberText: {
        marginLeft: 8,
        color: "#333",
    },
    button: {
        borderRadius: 30,
        paddingVertical: 15,
        backgroundColor: '#3194a0'
    },

});
export default Login