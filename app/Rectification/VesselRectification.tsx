import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import RectificationQuestions from './RectificationQuestions';

const VesselRectification = () => {
    const params = useLocalSearchParams();
    const { Question: q, 'Question No': no, inspectionId: inspectionId }: any = params;
    console.log('params', params);

    return (
        <RectificationQuestions q={q} no={no} inspectionId={inspectionId} />
    )
}

export default VesselRectification