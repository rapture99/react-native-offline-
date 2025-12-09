
import React, { createContext, useContext, useState } from "react";
import {
    HardwareFormData,
    HumanFormData,
    InspectionFormContextType,
    PhotoFormData,
    ProcessFormData,
    ResponseFormData
} from "../utils/types/FormDataTypes";

const defaultHardwareForm: HardwareFormData = {
    hardwareComment: "",
    selectedHardWareOption: "",
    hardwareNOC: "",
};

const defaultProcessForm: ProcessFormData = {
    processComment: "",
    selectedProcessOption: "",
    processNOC: "",
};

const defaultHumanForm: HumanFormData = {
    humanNOC: "",
};

const defaultResponseForm: ResponseFormData = {
    response: "",
    remarks: "",
    IMOResponse: "",
    responseDate: "",
    responseOption: "",
    hardwareComment: "",
    hardwareNAComment: "",
    hardwareNOC: "",
    humanNOC: "",
    humanNAComment: "",
    isHardwareNA: "",
    isHumanNA: "",
    isProcessNA: "",
    photographComment: "",
    photographNOC: "",
    processNOC: "",
    processComment: "",
    processNAComment: "",
    selectedHardWareOption: "",
    selectedHumanOption: "",
    selectedProcessOption: "",
    selectedPhotoghOption: "",
};

const defaultPhotoForm: PhotoFormData = {
    photographComment: "",
    remarks: "",
    selectedPhotographOption: "",
    radioControl: "",
};


const InspectionFormContext = createContext<InspectionFormContextType | null>(null);

export const InspectionFormProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [hardwareFormData, setHardwareFormData] = useState(defaultHardwareForm);
    const [processFormData, setProcessFormData] = useState(defaultProcessForm);
    const [humanFormData, setHumanFormData] = useState(defaultHumanForm);
    const [responseFormData, setResponseFormData] = useState(defaultResponseForm);
    const [photoFormData, setPhotoFormData] = useState(defaultPhotoForm);
    const [deletedAttachments, setDeletedAttachments] = useState<any[]>([]);
    const [hardwareObservationArray, setHardwareObservationArray] = useState<any[]>([]);
    const [processObservationArray, setProcessObservationArray] = useState<any[]>([]);
    const [humanObservationArray, setHumanObservationArray] = useState<any[]>([]);
    const [deletedObservation, setDeletedObservation] = useState<any[]>([]);
    const [openProcessSheet, setOpenProcessSheet] = useState(false);
    const [isProcessExpanded, setIsProcessExpanded] = useState(false);
    const [openHardwareSheet, setOpenHardwareSheet] = useState(false);
    const [isHumanExpanded, setIsHumanExpanded] = useState(false);
    const [openHumanSheet, setOpenHumanSheet] = useState(false);
    const [selectedAccordionValue, setSelectedAccordionValue,] = useState<string>('')
    const [openObservationDrawer, setOpenObservationDrawer] = useState<boolean>(false)
    const [isHardwareExpanded, setIsHardwareExpanded] = useState(false);

    const clearAllFormData = () => {
        setHardwareFormData(defaultHardwareForm);
        setProcessFormData(defaultProcessForm);
        setHumanFormData(defaultHumanForm);
        setResponseFormData(defaultResponseForm);
        setPhotoFormData(defaultPhotoForm);
        setSelectedAccordionValue('')
        setOpenObservationDrawer(false);
        setOpenHardwareSheet(false);
        setIsHardwareExpanded(false);
        setOpenProcessSheet(false);
        setIsProcessExpanded(false);
        setOpenHumanSheet(false)
        setIsHumanExpanded(false);

    };


    const handleHardwareValidation = () => { };
    const handleProcessValidation = () => { };
    const handleHumanValidation = () => { };

    return (
        <InspectionFormContext.Provider
            value={{
                hardwareFormData,
                setHardwareFormData,
                processFormData,
                setProcessFormData,
                humanFormData,
                setHumanFormData,
                responseFormData,
                setResponseFormData,
                photoFormData,
                setPhotoFormData,
                clearAllFormData,
                deletedAttachments,
                setDeletedAttachments,
                hardwareObservationArray,
                setHardwareObservationArray,
                processObservationArray,
                setProcessObservationArray,
                humanObservationArray,
                setHumanObservationArray,
                deletedObservation,
                setDeletedObservation,
                selectedAccordionValue,
                setSelectedAccordionValue,
                openObservationDrawer,
                setOpenObservationDrawer,
                openHardwareSheet,
                setOpenHardwareSheet,
                isHardwareExpanded,
                setIsHardwareExpanded,
                isProcessExpanded,
                setIsProcessExpanded,
                openProcessSheet,
                setOpenProcessSheet,
                isHumanExpanded,
                setIsHumanExpanded,
                openHumanSheet,
                setOpenHumanSheet,
            }}
        >
            {children}
        </InspectionFormContext.Provider>
    );



};

export const useInspectionForm = () => {
    const context = useContext(InspectionFormContext);
    if (!context) {
        throw new Error("useInspectionForm must be used within an InspectionFormProvider");
    }
    return context;
};
