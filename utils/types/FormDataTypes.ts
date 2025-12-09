export type HardwareFormData = {
    hardwareComment: string;
    selectedHardWareOption: string;
    hardwareNOC: string;
};

export type ProcessFormData = {
    processComment: string;
    selectedProcessOption: string;
    processNOC: string;
};

export type HumanFormData = {
    humanNOC: string;
};
export type UploadedFile = {
    id: string;
    file?: File | null;
    url: string;
    fileName: string;
    attachmentType: string;
    uri: string;
}
export type ResponseFormData = {
    response: string;
    remarks: string;
    IMOResponse: string;
    responseDate: string;
    responseOption: string,
    hardwareComment: string,
    hardwareNAComment: string,
    hardwareNOC: string,
    humanNOC: string,
    humanNAComment: string,
    isHardwareNA: string,
    isHumanNA: string,
    isProcessNA: string,
    photographComment: string,
    photographNOC: string,
    processNOC: string,
    processComment: string,
    processNAComment: string,
    selectedHardWareOption: string,
    selectedHumanOption: string,
    selectedProcessOption: string,
    selectedPhotoghOption: string,
};

export type PhotoFormData = {
    photographComment: string;
    remarks: string;
    selectedPhotographOption: string;
    radioControl: string;
};

export interface InspectionFormContextType {
    hardwareFormData: HardwareFormData;
    processFormData: ProcessFormData;
    humanFormData: HumanFormData;
    responseFormData: ResponseFormData;
    photoFormData: PhotoFormData;
    deletedAttachments: any[];
    hardwareObservationArray: any[];
    processObservationArray: any[];
    humanObservationArray: any[];
    deletedObservation: any[];
    selectedAccordionValue: string;
    openObservationDrawer: boolean;
    isHardwareExpanded: boolean;
    openHardwareSheet: boolean;
    openProcessSheet: boolean;
    isProcessExpanded: boolean;
    isHumanExpanded: boolean;
    openHumanSheet: boolean;
    setHardwareFormData: React.Dispatch<React.SetStateAction<HardwareFormData>>;
    setProcessFormData: React.Dispatch<React.SetStateAction<ProcessFormData>>;
    setHumanFormData: React.Dispatch<React.SetStateAction<HumanFormData>>;
    setResponseFormData: React.Dispatch<React.SetStateAction<ResponseFormData>>;
    setPhotoFormData: React.Dispatch<React.SetStateAction<PhotoFormData>>;
    setDeletedAttachments: React.Dispatch<React.SetStateAction<any[]>>;
    setHardwareObservationArray: React.Dispatch<React.SetStateAction<any[]>>;
    setProcessObservationArray: React.Dispatch<React.SetStateAction<any[]>>;
    setHumanObservationArray: React.Dispatch<React.SetStateAction<any[]>>;
    setDeletedObservation: React.Dispatch<React.SetStateAction<any[]>>;
    setSelectedAccordionValue: React.Dispatch<React.SetStateAction<string>>
    setOpenObservationDrawer: React.Dispatch<React.SetStateAction<boolean>>
    setOpenHardwareSheet: React.Dispatch<React.SetStateAction<boolean>>
    setIsHardwareExpanded: React.Dispatch<React.SetStateAction<boolean>>
    setOpenProcessSheet: React.Dispatch<React.SetStateAction<boolean>>
    setIsProcessExpanded: React.Dispatch<React.SetStateAction<boolean>>
    setIsHumanExpanded: React.Dispatch<React.SetStateAction<boolean>>
    setOpenHumanSheet: React.Dispatch<React.SetStateAction<boolean>>
    clearAllFormData: () => void;
}
