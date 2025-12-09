import React, { createContext, useContext, useRef } from "react";
import { DrawerLayoutAndroid } from "react-native";

type DrawerContextType = {
    openDrawer: () => void;
    closeDrawer: () => void;
    drawerRef: React.RefObject<DrawerLayoutAndroid | null>;
};

const DrawerContext = createContext<DrawerContextType | undefined>(undefined);

export const DrawerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const drawerRef = useRef<DrawerLayoutAndroid>(null);

    const openDrawer = () => drawerRef.current?.openDrawer();
    const closeDrawer = () => drawerRef.current?.closeDrawer();

    return (
        <DrawerContext.Provider value={{ drawerRef, openDrawer, closeDrawer }}>
            {children}
        </DrawerContext.Provider>
    );
};

export const useDrawer = () => {
    const context = useContext(DrawerContext);
    if (!context) throw new Error("useDrawer must be used within a DrawerProvider");
    return context;
};
