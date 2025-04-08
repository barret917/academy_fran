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

export const resetPassword = async (values: any) => {
  try {
    const response = await axiosApi.post('/reset-password', values);
    return response.data;
  } catch (error: any) {
    console.error('Ошибка  энпоинта восстановления пароля:', error);
    throw error;
  }
};

export const forgotPassword = async (values: any) => {
  try {
    const response = await axiosApi.post('/forgot-password', values);
    return response.data;
  } catch (error) {
    console.error("Ошибка энпоинта при отправке почты на восстановление пароля")
  }
};


export const changePassword = async (values: any) => {
  const { userToken, oldPassword, newPassword } = values;

  try {
    const response = await axiosApi.post(
      '/change-password',
      { oldPassword, newPassword },
      {
        headers: {
          Authorization: `Bearer ${userToken}`,
        },
      }
    );
    return response.data;
  } catch (error: any) {
    throw error;
  }
};
