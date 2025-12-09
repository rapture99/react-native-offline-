// src/net/useOnlineStatus.ts
import NetInfo, { NetInfoState } from "@react-native-community/netinfo";
import { useEffect, useRef, useState } from "react";
import { AppState } from "react-native";

type OnlineStatus = {
    isConnected: boolean | null;
    isInternetReachable: boolean | null;
    isBackendReachable: boolean;
};

const PING_URL = "https://uat.icheck.elementree.co.in/api/native/sire/health";
const PING_TIMEOUT_MS = 4000;
const PING_INTERVAL_MS = 10000;

// ✅ Configure NetInfo ONCE at module load (before any listeners)
NetInfo.configure({
    // You can use a lightweight 204 endpoint for internet reachability if you want:
    // reachabilityUrl: "https://clients3.google.com/generate_204",
    reachabilityUrl: PING_URL,
    reachabilityTest: async () => true, // we still do our own backend ping below
});

async function ping(url: string, timeout = PING_TIMEOUT_MS): Promise<boolean> {
    try {
        const ctrl = new AbortController();
        const id = setTimeout(() => ctrl.abort(), timeout);
        const res = await fetch(url, { method: "GET", signal: ctrl.signal });
        clearTimeout(id);
        return res.ok;
    } catch {
        return false;
    }
}

export function useOnlineStatus(): OnlineStatus {
    const [state, setState] = useState<OnlineStatus>({
        isConnected: null,
        isInternetReachable: null,
        isBackendReachable: false,
    });

    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const mountedRef = useRef(true);

    // Keep a single function to compute + set connectivity
    const recompute = async (s?: NetInfoState) => {
        // Either use the provided state (from listener) or fetch fresh
        const snapshot = s ?? (await NetInfo.fetch());
        const isConn = Boolean(snapshot.isConnected);
        const isInet = snapshot.isInternetReachable ?? false;

        let backend = false;
        if (isConn) backend = await ping(PING_URL);

        if (!mountedRef.current) return;
        setState({ isConnected: isConn, isInternetReachable: isInet, isBackendReachable: backend });

        // Manage retry timer for backend reachability
        if (!backend) {
            if (!timerRef.current) {
                timerRef.current = setInterval(async () => {
                    const ok = await ping(PING_URL);
                    if (ok && mountedRef.current) {
                        setState((prev) => ({ ...prev, isBackendReachable: true }));
                        clearInterval(timerRef.current as number);
                        timerRef.current = null;
                    }
                }, PING_INTERVAL_MS);
            }
        } else if (timerRef.current) {
            clearInterval(timerRef.current as number);
            timerRef.current = null;
        }
    };

    useEffect(() => {
        mountedRef.current = true;

        // Seed immediately so UI updates without waiting for navigation changes
        recompute();

        // Subscribe to OS connectivity changes
        const unsub = NetInfo.addEventListener(recompute);

        // Also re-check when app returns to foreground (helps headers/portals)
        const appSub = AppState.addEventListener("change", (st) => {
            if (st === "active") recompute();
        });

        return () => {
            mountedRef.current = false;
            unsub();
            appSub.remove();
            if (timerRef.current) clearInterval(timerRef.current as number);
            timerRef.current = null;
        };
    }, []);

    return state;
}
