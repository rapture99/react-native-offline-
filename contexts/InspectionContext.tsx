import React, {
    createContext,
    ReactNode,
    useContext,
    useMemo,
    useState,
} from "react";

/** ==== Types ==== */
export interface Inspection {
    inspectionId: number;
    inspection_id: number;
    checklist_id: number;
    dateOfInspection: Date;
    placeOfInspection: string;
    inspectornames: string;
    checklistRemark: string;
    inspectionType: string;
    isSendForReview: string;
    isReviewCompleted: string;
    progress: number;
    lastVisitedQuestion: string;
}

export interface InspectionContextType {
    currentInspection: Partial<Inspection> | null;
    setCurrentInspection: (inspection: Partial<Inspection> | null) => void;
}

/** ==== Context ==== */
const InspectionContext = createContext<InspectionContextType | undefined>(
    undefined
);

/** ==== Provider ==== */
export const InspectionProvider = ({ children }: { children: ReactNode }) => {
    const [currentInspection, setCurrentInspection] = useState<
        Partial<Inspection> | null
    >(null);

    // memoize value to avoid re-renders
    const value = useMemo(
        () => ({ currentInspection, setCurrentInspection }),
        [currentInspection]
    );

    return (
        <InspectionContext.Provider value={value}>
            {children}
        </InspectionContext.Provider>
    );
};

/** ==== Hook ==== */
export const useInspection = (): InspectionContextType => {
    const context = useContext(InspectionContext);
    if (!context) {
        throw new Error("useInspection must be used within an InspectionProvider");
    }
    return context;
};
