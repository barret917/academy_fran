import { axiosApi } from './apiClient';

export const getAllTeachers = async () => {
  try {
    const response = await axiosApi.get('/teachers');
    return response.data;
  } catch (error) {
    console.error('Ошибка энпоинта при получении учителей');
  }
};

export const deleteTeacher = async (id: any) => {
  try {
    const response = await axiosApi.delete(`/teachers/${id}`);
    return response.data
  } catch (error) {
    console.log("Ошибка энпоинта при удалении учителя", error)
  }
};