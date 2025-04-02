import { axiosApi } from "./apiClient"

export const getAllStudents = async () => {
  try {
      const response = await axiosApi.get("/getAllStudents");
      return response.data
  } catch (error) {
    console.error("Ошибка энпоинта при получении пользователей")
  }
}

export const deleteStudent = async (id: any) => {
    try {
      const response = await axiosApi.delete(`/students/${id}`);
      return response.data
    } catch (error) {
        console.log('Ошибка энпоинта при удалении студента',error)
    }
}