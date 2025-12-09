import { processTreeNode } from '@/interfaces/process.interface';
import { ResponseFormData } from '@/utils/types/FormDataTypes';
import React, { useCallback, useState } from 'react';
import { View } from 'react-native';
import { ProgressStep, ProgressSteps } from 'react-native-progress-steps';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import NatureOfConcernStep from './NatureOfConcernStep';
import NotAnswerableStep from './NotAnswerableStep';
import ProcessObservationStep from './ProcessObservationStep';
interface ProcessAccordionProps {
    selectedProcessOption: string;
    setOpenProcessSheet: React.Dispatch<React.SetStateAction<any>>;
    processObservationArray: any[];
    setProcessObservationArray: React.Dispatch<React.SetStateAction<any[]>>;
    setIsProcessExpanded: React.Dispatch<React.SetStateAction<any>>;
    processObservationValues: any;
    setProcessObservationValues: React.Dispatch<React.SetStateAction<any>>;
    responseFormData: any;
    setResponseFormData: React.Dispatch<React.SetStateAction<ResponseFormData>>;
}

const processRadioControlValues = [
    "No procedure",
    "Procedure not present/available/accessible",
    "Too many/conflicting procedures",
    "Procedure clarity and understandability",
    "Other - provide reason",
    "Procedure realism/feasibility/suitability",
    "Procedure completeness/validity/version",
    "Communication of procedure/practice updates",
    "Other-Text",
];

const ProcessAccordion: React.FC<ProcessAccordionProps> = ({
    selectedProcessOption,
    setOpenProcessSheet,
    processObservationArray,
    setProcessObservationArray,
    setIsProcessExpanded,
    processObservationValues,
    setProcessObservationValues,
    responseFormData,
    setResponseFormData
}: ProcessAccordionProps) => {

    const [errors, setErrors] = useState(false);
    const handleSelectNode = useCallback((node: processTreeNode) => {
        setProcessObservationValues((prev: any) => ({ ...prev, selectedOption: node.processlabel }))
    }, [setProcessObservationValues]);

    const validateObservation = useCallback(() => {
        return Boolean(processObservationValues.selectedOption);
    }, [processObservationValues]);

    const handleProcessGenerate = () => {
        const count = processObservationArray?.length || 0;
        const observation = {
            observationType: "process",
            id: count + 1,
            processObservationNo: count + 1,
            selectedOption: processObservationValues.selectedOption,
            selectedConcern: processObservationValues.selectedConcern,
            comment: processObservationValues.comment,
            attachments: processObservationValues.attachments
        }
        setProcessObservationArray(prev => [...(prev || []), observation]);
        setIsProcessExpanded(false);
        setOpenProcessSheet(false);
    }

    return (
        <View style={{ flex: 1, }}>
            {selectedProcessOption === "Procedure Missing, Inadequate Or Inaccurate" && (
                <View style={{ flex: 1 }}>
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
                        labelFontSize={hp(1.2)}
                    >
                        <ProgressStep onNext={() => setErrors(!validateObservation())} errors={errors} label="Process Options">
                            <ProcessObservationStep onSelect={handleSelectNode} selectedOption={processObservationValues.selectedOption} />
                        </ProgressStep>
                        <ProgressStep onSubmit={handleProcessGenerate} label=" Nature of Concern">
                            {/* <NotAnswerableStep
                                options={processRadioControlValues}
                                setOpenProcessSheet={setOpenProcessSheet}
                                responseFormData={responseFormData}
                                setResponseFormData={setResponseFormData}

                            /> */}
                            <NatureOfConcernStep
                                options={processRadioControlValues}

                                setProcessObservationValues={setProcessObservationValues}
                                processObservationValues={processObservationValues}

                            />
                        </ProgressStep>
                    </ProgressSteps>
                </View>
            )}
            {selectedProcessOption === "Not Answerable" && (
                <NotAnswerableStep
                    options={processRadioControlValues}
                    setOpenProcessSheet={setOpenProcessSheet}
                    responseFormData={responseFormData}
                    setResponseFormData={setResponseFormData}
                />
            )}
        </View>
    )
}

export default ProcessAccordion