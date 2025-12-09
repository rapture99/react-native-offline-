import * as SecureStore from "expo-secure-store";
import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from "react";

/** ==== Minimal persisted schema ==== */
export interface StoredUser {
    userId: number;
    companyId: number;
    vesselId: number;
    token?: string; // if needed for API
}

/** ==== Expanded runtime schema (from API/SQLite) ==== */
export interface UserData extends StoredUser {
    email?: string;
    role?: string;
    firstName?: string;
    lastName?: string;
    vessel?: {
        vesselName: string;
        vesselImo: string;
        checklistId: number;
    };
}

/** ==== Internal constants ==== */
const USER_KEY = "loggedInUser";

/** ==== Storage helpers ==== */
async function storageSave(user: StoredUser) {
    await SecureStore.setItemAsync(USER_KEY, JSON.stringify(user));
}
async function storageGet(): Promise<StoredUser | null> {
    const data = await SecureStore.getItemAsync(USER_KEY);
    return data ? (JSON.parse(data) as StoredUser) : null;
}
async function storageRemove() {
    await SecureStore.deleteItemAsync(USER_KEY);
}

/** ==== Context shape ==== */
type UserContextValue = {
    user: UserData | null;
    loading: boolean;
    saveUser: (user: StoredUser) => Promise<void>;
    removeUser: () => Promise<void>;
    refreshUser: () => Promise<void>;
    updateUser: (patch: Partial<StoredUser>) => Promise<void>;
};

const UserContext = createContext<UserContextValue | undefined>(undefined);

/** ==== Provider ==== */
export const UserProvider: React.FC<React.PropsWithChildren> = ({
    children,
}) => {
    const [user, setUser] = useState<UserData | null>(null);
    const [loading, setLoading] = useState(true);

    /** Hydrate once from SecureStore */
    useEffect(() => {
        (async () => {
            try {
                const stored = await storageGet();
                if (stored) {
                    // Here you could also fetch expanded info from API/SQLite
                    const expanded: UserData = { ...stored };
                    setUser(expanded);
                }
            } catch (e) {
                console.error("Failed to load user from SecureStore:", e);
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    /** Save + persist minimal data */
    const saveUser = useCallback(async (u: StoredUser) => {
        try {
            await storageSave(u);
            setUser({ ...u });
        } catch (e) {
            console.error("Failed to save user:", e);
            throw e;
        }
    }, []);

    /** Remove everything */
    const removeUser = useCallback(async () => {
        try {
            await storageRemove();
            setUser(null);
        } catch (e) {
            console.error("Failed to remove user:", e);
            throw e;
        }
    }, []);

    /** Refresh from storage */
    const refreshUser = useCallback(async () => {
        try {
            setLoading(true);
            const stored = await storageGet();
            setUser(stored ? { ...stored } : null);
        } catch (e) {
            console.error("Failed to refresh user:", e);
        } finally {
            setLoading(false);
        }
    }, []);

    /** Merge partial updates */
    const updateUser = useCallback(
        async (patch: Partial<StoredUser>) => {
            const current = (await storageGet()) ?? (user as StoredUser | null);
            if (!current) return;
            const merged: StoredUser = { ...current, ...patch };
            await storageSave(merged);
            setUser({ ...merged });
        },
        [user]
    );

    const value = useMemo<UserContextValue>(
        () => ({ user, loading, saveUser, removeUser, refreshUser, updateUser }),
        [user, loading, saveUser, removeUser, refreshUser, updateUser]
    );

    return (
        <UserContext.Provider value={value}>{children}</UserContext.Provider>
    );
};

/** ==== Hook ==== */
export function useUser() {
    const ctx = useContext(UserContext);
    if (!ctx) throw new Error("useUser must be used within a UserProvider");
    return ctx;
}
