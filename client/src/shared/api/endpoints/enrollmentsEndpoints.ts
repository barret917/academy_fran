import { axiosApi } from "./apiClient";

export const getAllEnrollMents = async () => {
    try {
        const response = await axiosApi.get("/enrollments");
        return response.data
    } catch (error) {
        console.error("Ошибка энпоинта при получении заявок",error)
    }
}