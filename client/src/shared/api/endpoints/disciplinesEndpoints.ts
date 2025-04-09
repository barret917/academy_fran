import { axiosApi } from "./apiClient";

export const addDiscipline = async (formData: FormData) => {
  try {
    const response = await axiosApi.post("/addDisciplines", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error: any) {
    console.error("Ошибка энпоинта при добавлении дисциплины:", error);
    throw error;
  }
};

export const getAllDisciplines = async () => {
  try {
    const response = await axiosApi.get("/disciplines");
    return response.data;
  } catch (error: any) {
    console.error("Ошибка энпоинта при получении дисциплин");
    throw error;
  }
};

export const deleteDiscipline = async (id: number) => {
  try {
    const response = await axiosApi.delete(`/disciplines/${id}`);
    return response.data;
  } catch (error) {
    console.error("Ошибка энпоинта удаления:", error);
    throw error;
  }
};

export const getDiscipline = async (id: any) => {
  try {
    const response = await axiosApi.get(`/disciplines/${id}`);
    return response.data;
  } catch (error) {
    console.error("Ошибка энпоинта при получении дисциплины");
    throw error;
  }
};

export const updateDiscipline = async (id: any, formData: FormData) => {
  try {
    const response = await axiosApi.put(`/disciplines/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Ошибка энпоинта при обновлении дисциплины");
    throw error;
  }
};
