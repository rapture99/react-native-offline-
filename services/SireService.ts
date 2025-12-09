import { Platform } from "react-native";
import axiosInstance from "./AxiosInstance";



export const getInspectionDataBySelectedQuestions = async (inspectionId: any,
    checklistId: number) => {
    try {
        const response = await axiosInstance.get(`native/sire/index/inspection`, {
            params: { inspectionId, checklistId }
        });

        return response.data;
    } catch (error) {
        console.error('Error fetching questions from vessel type:', error);
        return [];
    }
};

export const getTrackprogress = async (companyId: any, checklistId: any) => {
    const response = await axiosInstance.get(
        `native/sire/getTrackProgress/${companyId}/${checklistId}`
    );

    return response.data;
}

export const getIsChapterCompleted = async (
    chapter: any,
    email: string,
    checklistId: string,
    userRank: string
): Promise<any> => {
    try {
        const response = await axiosInstance.get(
            `native/sire/isChapterCompleted/${checklistId}/${userRank}`
        );
        return response.data;
    } catch (error) {
        console.error("Error fetching chapter completion status:", error);
        throw error;
    }
};

export const updateInspectionProgressPercent = async (checkListId: any, userRank: any) => {
    const response = await axiosInstance.get(
        `native/sire/vessel/inspection/progress/${checkListId}/${userRank}`
    );
    return response.data;
}
export const fetchVesselInspection = async (vesselId: number) => {

    try {
        const response = await axiosInstance.get(`native/sire/vessel/all-inspection/${vesselId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching vessel inspection:', error);
        return [];
    }
};

export const fetchQuestionsFromVesselType = async (tags: any, inspectionType: any, checklistId: any) => {

    try {
        const response = await axiosInstance.get(`native/sire/vessel/question`, {
            params: { checklistId, tags, inspectionType }
        });
        return response.data;
    } catch (error) {
        console.log('Error fetching questions from vessel type:', error);
        return [];
    }
};

export const fetchRectificationDataByQuestion = async (questionNo: any, inspectionId: any) => {
    try {
        const response = await axiosInstance.get('native/sire/vessel/rectification', {
            params: {
                questionNo: questionNo,
                inspectionId: inspectionId,
            }
        })
        console.log(response);
        "http://192.168.86.212:8080/api/native/sire/vessel/rectification?questionNo=2.1.1&inspectionId=5"
        return response.data;
    } catch (error) {
        console.log('Error fetching questions from vessel type:', error);
        return [];
    }
}

export const saveProgress = async (formData: FormData) => {
    try {

        const response = await axiosInstance.post(`native/sire/userprogress`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    }
    catch (error) {
        console.error('Error saving progress:', error);
        throw error;
    }
}

export const getUserProgress = async (data: any) => {
    try {
        const response = await axiosInstance.get(`native/sire/vessel/userprogress`, {
            params: {
                currentQuestion: data.currentQuestion,
                inspectionId: data.inspectionId,
            },
        });
        return response.data;
    }
    catch (error) {
        console.error('Error getUserProgress progress:', error);
        throw error;
    }
}


export const getObservationForInspection = async (data: any) => {
    try {

        const response = await axiosInstance.get(`native/sire/observations`, {
            params: {
                checklistId: data.checklistId,
                inspectionId: data.inspectionId,
                companyId: data.companyId,
            },
        });
        return response.data;
    }
    catch (error) {
        console.error('Error getObservationForInspection progress:', error);
        throw error;
    }
}


export const postRectificationData = async (data: any, attachments: any[]) => {
    try {
        const formData = new FormData();
        formData.append('data', JSON.stringify(data));

        attachments.forEach((asset) => {
            formData.append('attachments', {
                uri: Platform.OS === 'android' ? asset.uri : asset.uri.replace('file://', ''), // Handle iOS file path
                type: asset.type, // MIME type
                name: asset.name, // File name
            } as any); // TypeScript workaround
        });
        const response = await axiosInstance.post('native/sire/vessel/rectification', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        })
        return response.data;
    }
    catch (error) {
        console.error('Error saving progress:', error);
        throw error;
    }
}


export const syncMigrationData = async (vesselId: any, userId: any) => {
    try {
        const response = await axiosInstance.get(`native/sire/migration-v1`, {
            params: {
                vesselId: vesselId,
                userId: userId,
            },
        });
        console.log(response.data)
        return response.data;

    }
    catch (error) {
        console.error('Error syncMigrationData progress:', error);
        throw error;
    }
}

export const syncFromApi = async (vesselId: any, userId: any) => {
    try {
        const response = await axiosInstance.get(`native/sire/getdatav1`, {
            params: {
                vesselId: vesselId,
                userId: userId,
            },
        });
        return response.data;
    }
    catch (error) {
        console.error('Error syncFromApi progress:', error);
        throw error
    }
}

export const inspectionAttachments = async (inspectionId: any, checklistId: number, companyId: any) => {
    try {
        const response = await axiosInstance.get(`/sire/inspection-attachments`,
            { params: { inspectionId, checklistId, companyId } }
        );
        return response.data;
    }
    catch (error) {
        console.error('Error inspectionAttachments progress:', error);
        throw error
    }
};

