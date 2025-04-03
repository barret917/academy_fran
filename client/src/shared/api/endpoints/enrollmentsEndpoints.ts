import { axiosApi } from "./apiClient";

export const getAllEnrollMents = async () => {
    try {
        const response = await axiosApi.get("/enrollments");
        return response.data
    } catch (error) {
        console.error("Ошибка энпоинта при получении заявок",error)
    }
}

export const changeEnrollMent = async (endpoint: string, values:any) => {
    try {
        const response = await axiosApi.post(`/enrollments/${endpoint}`,values);
        response.data
    } catch (error) {
        console.error("Ошибка энпоинта при принятии заявки")
    }
}
export const createEnrollMent = async (values:any) => {
    try {
        const response=await axiosApi.post('/enrollments',values)
    } catch (error) {
        console.error("Ошибка энпоинта при создании заявки",error)
    }
}

export const getAllEnrollmentById = async (id:any) => {
    try {
        const response = await axiosApi.get(`/enrollments?userId=${id}`); 
        return response.data;
    } catch (error) {
        console.error('Ошибка энпоинта при запросе на зявку',error)
    }
}