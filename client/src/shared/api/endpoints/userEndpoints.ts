import { axiosApi } from './apiClient';

export const getUser = async (token: string) => {
  try {
    const response = await axiosApi.get(`/profile/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error: any) {
    console.error('Ошибка при получении пользователя:', error);
    throw error;
  }
};

export const getUserEmailEnd = async (values: any) => {
  try {
    const response = await axiosApi.post('/login', values);
    return response.data;
  } catch (error: any) {
    console.error('Ошибка энпоинта логина:', error);
    throw error;
  }
};

export const updateUserData = async (values: any, token: any) => {
  try {
    const response = await axiosApi.put('/profile/me', values, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    console.error('Не удалось обновить пользователя', error);
  }
};

