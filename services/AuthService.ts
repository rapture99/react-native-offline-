import axiosInstance from './AxiosInstance';

export const login = async (data: any) => {
    try {
        const response = await axiosInstance.post('auth/login', data);
        return response.data;
    } catch (error) {
        console.error('Login error:', JSON.stringify(error));
        return { success: false, message: 'Server login error' };
    }
};

export const fetchUserPayloadData = async () => {
    try {
        const response = await axiosInstance.get('auth/user');
        return response.data;

    }
    catch (error) {
        console.error('fetchUserPayloadData error:', error);
        return { success: false, message: ' Server fetch User Payload error' };
    }
}