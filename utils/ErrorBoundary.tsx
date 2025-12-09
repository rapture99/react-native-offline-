// ErrorBoundary.tsx
import * as Clipboard from 'expo-clipboard';
import React, { type ErrorInfo } from 'react';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// Optional: Expo helpers
// import * as Updates from 'expo-updates';
// import * as Clipboard from 'expo-clipboard';

type ErrorBoundaryProps = {
    children: React.ReactNode;
    onReset?: () => void;
    extraInfo?: () => Record<string, any>;
};

type ErrorBoundaryState = {
    error?: unknown;
    errorInfo?: ErrorInfo;       // ✅ no `null` in the type
    showStack: boolean;
    copied?: boolean;
};

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
    state: ErrorBoundaryState = {
        error: undefined,
        errorInfo: undefined,       // ✅ initialize with undefined
        showStack: false,
        copied: false,
    };

    static getDerivedStateFromError(error: unknown): Partial<ErrorBoundaryState> {
        return { error };
    }

    componentDidCatch(error: unknown, errorInfo: ErrorInfo) {
        console.error('[ErrorBoundary] Caught error:', error, errorInfo);
        this.setState({ errorInfo }); // ✅ always an ErrorInfo, never null
    }

    private reset = () => {
        this.setState({ error: undefined, errorInfo: undefined, showStack: false, copied: false });
        this.props.onReset?.();
    };

    // Attempt to classify likely root cause & hints
    private classifyError(error: unknown, info?: ErrorInfo) {
        const name = (error as any)?.name as string | undefined;
        const message = (error as any)?.message as string | undefined;
        const msg = `${name ?? 'Error'}: ${message ?? String(error)}`;

        if (/Invalid hook call/i.test(msg)) {
            return {
                type: 'React Hooks Misuse',
                cause: 'Hooks used conditionally or multiple React copies in bundle.',
                hints: [
                    'Ensure all hooks are called unconditionally at the top level of components.',
                    'Check for duplicate React versions (e.g., `npm ls react`).',
                    'Avoid returning early before hooks are declared.',
                ],
            };
        }
        if (/Rendered fewer hooks than expected/i.test(msg)) {
            return {
                type: 'Hooks Order Changed',
                cause: 'Conditional return or changed render path altered hooks order.',
                hints: [
                    'Remove early returns before hooks are declared.',
                    'Keep hooks’ call order identical on every render.',
                ],
            };
        }
        if (/Network Error/i.test(msg)) {
            return {
                type: 'Network Error',
                cause: 'Request failed (offline/CORS/bad domain/cert).',
                hints: [
                    'Verify baseURL and device connectivity.',
                    'If HTTP on Android (dev), enable cleartext traffic.',
                    'Open the URL in the device browser to confirm.',
                ],
            };
        }
        if (/undefined is not an object|cannot read properties/i.test(msg)) {
            return {
                type: 'Runtime Type Error',
                cause: 'Accessing a property of undefined/null.',
                hints: [
                    'Add null checks (optional chaining) before access.',
                    'Validate API responses and function params.',
                ],
            };
        }
        if (/requireNativeComponent.*not found|Native module.*null/i.test(msg)) {
            return {
                type: 'Missing Native Module',
                cause: 'A native dependency is not in this build.',
                hints: [
                    'Ensure the library is compatible with your Expo SDK.',
                    'For bare builds, re-run prebuild and rebuild the app.',
                ],
            };
        }

        return {
            type: name ?? 'Unhandled Error',
            cause: 'Unknown root cause.',
            hints: ['Inspect the stack trace below.', 'Reproduce with dev logs open.'],
        };
    }

    private buildDiagnosticBlob() {
        const { error, errorInfo } = this.state;
        const env: Record<string, any> = {
            platform: Platform.OS,
            platformVersion: Platform.Version,
            jsEngine: (global as any)?.HermesInternal ? 'Hermes' : 'JSC',
            reactVersion: (React as any)?.version,
        };
        const extra = this.props.extraInfo?.() ?? {};
        return {
            when: new Date().toISOString(),
            error: {
                name: (error as any)?.name,
                message: (error as any)?.message ?? String(error),
                stack: (error as any)?.stack,
            },
            componentStack: errorInfo?.componentStack,
            env,
            extra,
        };
    }

    private copyDetails = async () => {
        try {
            const text = JSON.stringify(this.buildDiagnosticBlob(), null, 2);
            // await Clipboard.setStringAsync(text);
            console.log('[ErrorBoundary dump]\n', text);
            await Clipboard.setStringAsync(text);
            this.setState({ copied: true });
            setTimeout(() => this.setState({ copied: false }), 1800);

        } catch {
            // ignore
        }
    };

    private reloadApp = async () => {
        try {
            // if (Updates?.reloadAsync) await Updates.reloadAsync();
            this.reset();
        } catch {
            this.reset();
        }
    };

    render() {
        const { error, errorInfo, showStack } = this.state;

        if (!error) return this.props.children;

        // ✅ `errorInfo` is ErrorInfo | undefined, no null
        const classification = this.classifyError(error, errorInfo);
        // (optional) const diag = this.buildDiagnosticBlob();

        return (
            <View style={styles.root}>
                <View style={styles.card}>
                    <Text style={styles.title}>Something went wrong</Text>

                    <View style={styles.row}>
                        <Text style={styles.label}>Type:</Text>
                        <Text style={styles.value}>{classification.type}</Text> {/* ✅ don’t render object */}
                    </View>

                    <View style={styles.row}>
                        <Text style={styles.label}>Message:</Text>
                        <Text style={styles.value}>{(error as any)?.message ?? String(error)}</Text>
                    </View>

                    <View style={styles.row}>
                        <Text style={styles.label}>Probable cause:</Text>
                        <Text style={styles.value}>{classification.cause}</Text>
                    </View>

                    {!!classification.hints?.length && (
                        <View style={{ marginTop: 8 }}>
                            <Text style={styles.label}>Hints:</Text>
                            {classification.hints.map((h, i) => (
                                <Text key={i} style={styles.hint}>• {h}</Text>
                            ))}
                        </View>
                    )}

                    <TouchableOpacity onPress={() => this.setState({ showStack: !showStack })}>
                        <Text style={styles.link}>{showStack ? 'Hide' : 'Show'} component stack</Text>
                    </TouchableOpacity>

                    {showStack && (
                        <ScrollView style={styles.stackBox}>
                            <Text style={styles.stackText}>
                                {errorInfo?.componentStack}
                            </Text>
                        </ScrollView>
                    )}

                    <View style={styles.actions}>
                        <TouchableOpacity style={[styles.btn, styles.primary]} onPress={this.reset}>
                            <Text style={styles.btnText}>Retry</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.btn, styles.secondary]} onPress={this.copyDetails}>
                            <Text style={styles.btnText}>Copy details</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.btn, styles.secondary]} onPress={this.reloadApp}>
                            <Text style={styles.btnText}>Reload app</Text>
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.meta}>
                        {Platform.OS} · {String(Platform.Version)} · {(global as any)?.HermesInternal ? 'Hermes' : 'JSC'}
                    </Text>
                </View>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    root: { flex: 1, padding: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8fafc' },
    card: {
        width: '100%',
        maxWidth: 720,
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: 'rgba(0,0,0,0.08)',
    },
    title: { fontWeight: '800', fontSize: 18, marginBottom: 8, color: '#111827' },
    row: { flexDirection: 'row', marginTop: 6 },
    label: { width: 120, fontWeight: '700', color: '#374151' },
    value: { flex: 1, color: '#111827' },
    hint: { color: '#374151', marginTop: 2 },
    link: { color: '#2563eb', fontWeight: '600', marginTop: 10 },
    stackBox: { maxHeight: 180, marginTop: 8, backgroundColor: '#0f172a', borderRadius: 8, padding: 10 },
    stackText: { color: '#e5e7eb', fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace', fontSize: 12 },
    actions: { flexDirection: 'row', gap: 10, marginTop: 14, flexWrap: 'wrap' },
    btn: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 10 },
    primary: { backgroundColor: '#111827' },
    secondary: { backgroundColor: '#374151' },
    btnText: { color: '#fff', fontWeight: '700' },
    meta: { textAlign: 'right', color: '#6b7280', marginTop: 10, fontSize: 12 },
});
