import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: 'https://uat.icheck.elementree.co.in/api',
    timeout: 15000,
    // baseURL: 'http://192.168.86.234:8080/api',
    withCredentials: true,
});//moto-6ddb140c78459d24

export default axiosInstance;
