import { ResponseFormData } from '@/utils/types/FormDataTypes';
import React, { useCallback, useState } from 'react';
import { View } from 'react-native';
import { TextInput } from 'react-native-paper';
import { ProgressStep, ProgressSteps } from 'react-native-progress-steps';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import HardwareObservationStep from './HardwareObservationStep';
import NatureOfConcernStep from './NatureOfConcernStep';
import NotAnswerableStep from './NotAnswerableStep';
interface HardwareAccordionProps {
    selectedHardwareOption: string;
    hardwareObservationValues: any;
    setHardwareObservationValues: React.Dispatch<React.SetStateAction<any>>;
    hardwareObservationArray: any[];
    setHardwareObservationArray: React.Dispatch<React.SetStateAction<any[]>>;
    setIsHardwareExpanded: React.Dispatch<React.SetStateAction<boolean>>;
    setOpenHardwareSheet: React.Dispatch<React.SetStateAction<boolean>>;
    responseFormData: any;
    setResponseFormData: React.Dispatch<React.SetStateAction<ResponseFormData>>;
}

const hardwareRadioControlValues = [
    "Maintenance task available - not completed",
    "Maintenance task available - records incompatible with condition seen",
    "Maintenance deferred - awaiting spares",
    "Maintenance deferred - awaiting out of service / gas free",
    "Sudden failure - maintenance tasks available and up to date",
    "Other-Text",
];

const HardwareAccordion: React.FC<HardwareAccordionProps> = ({
    selectedHardwareOption,
    hardwareObservationValues,
    setHardwareObservationValues,
    hardwareObservationArray,
    setHardwareObservationArray,
    setIsHardwareExpanded,
    setOpenHardwareSheet,
    responseFormData,
    setResponseFormData
}) => {
    const [errors, setErrors] = useState(false);
    const handleSelectNode = useCallback((node: any) => {
        setHardwareObservationValues((prev: any) => ({ ...prev, selectedOption: node.label }));
    }, [setHardwareObservationValues]);

    const validateObservation = useCallback(() => {
        return Boolean(hardwareObservationValues.selectedOption);
    }, [hardwareObservationValues]);

    const handleGenerate = () => {
        const count = hardwareObservationArray?.length || 0;
        const observation = {
            observationType: "hardware",
            id: count + 1,
            hardwareObservationNo: count + 1,
            selectedOption: hardwareObservationValues.selectedOption,
            selectedConcern: hardwareObservationValues.selectedConcern,
            comment: hardwareObservationValues.comment,
            attachments: hardwareObservationValues.attachments
        };
        setHardwareObservationArray(prev => [...(prev || []), observation]);
        setIsHardwareExpanded(false);
        setOpenHardwareSheet(false);
    };

    return (
        <View style={{ flex: 1 }}>
            {selectedHardwareOption === "Observable OR Detectable Deficiency" && (
                <ProgressSteps
                    borderWidth={3}
                    progressBarColor="#3194a0"
                    activeStepIconBorderColor="#3194a0"
                    completedStepIconColor="#3194a0"
                    activeStepIconColor="#3194a0"
                    completedProgressBarColor="#3194a0"
                    activeLabelColor="#3194a0"
                    activeStepNumColor={"#FFFFFF"}
                    completedStepNumColor={"#FFFFFF"}
                    disabledStepNumColor={"#FFFFFF"}
                    completedCheckColor={"#FFFFFF"}
                    labelFontSize={hp(1)}
                >
                    <ProgressStep onNext={() => setErrors(!validateObservation())} errors={errors} label="Hardware Options" >
                        <HardwareObservationStep onSelect={handleSelectNode} selectedOption={hardwareObservationValues.selectedOption} />
                    </ProgressStep>
                    <ProgressStep onSubmit={handleGenerate} label=" Nature of Concern">
                        <NatureOfConcernStep
                            options={hardwareRadioControlValues}
                            setHardwareObservationValues={setHardwareObservationValues}
                            hardwareObservationValues={hardwareObservationValues}

                        />
                    </ProgressStep>
                </ProgressSteps>
            )}
            {selectedHardwareOption === "Not Answerable" && (
                <NotAnswerableStep
                    options={hardwareRadioControlValues}
                    setOpenHardwareSheet={setOpenHardwareSheet}
                    responseFormData={responseFormData}
                    setResponseFormData={setResponseFormData}
                />
            )}

        </View>
    )
}

export default HardwareAccordion