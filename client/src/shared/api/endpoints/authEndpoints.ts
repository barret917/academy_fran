import { axiosApi } from './apiClient';

export const register = async (values: any) => {
  try {
    const response = await axiosApi.post('/register', values);
    return response.data;
  } catch (error: any) {
    console.error('Ошибка энпоинта при регистрации:', error);
    throw error;
  }
};

export const confirmCode = async (values: any) => {
  try {
    const response = await axiosApi.post('/confirm', values);
    return response.data;
  } catch (error: any) {
    console.error('Ошибка энпоинта подтверждения кода:', error);
    throw error;
  }
};

export const requestNewPassword = async (values: any) => {
  try {
    const response = await axiosApi.post('/new-password', values);
    return response.data;
  } catch (error: any) {
    console.error('Ошибка  энпоинта восстановления пароля:', error);
    throw error;
  }
};
