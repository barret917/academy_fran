import { axiosApi } from './apiClient';

export const createQuestions = async (values: any) => {
  try {
    const response = await axiosApi.post('/questions', values);
    return response;
  } catch (error) {
    console.error('Не удалось отправить заявку по оставшимся вопросам!', error);
  }
};

export const getAllQuestions = async () => {
  try {
    const response = await axiosApi('/questions');
    return response.data
  } catch (error) {
    console.log('Ошибка энпоинта при получении вопросов',error)
  }
}

export const deleteQuestion = async (id: any) => {
  try {
    const response = await axiosApi.delete(`/questions/${id}`);
    return response.data
  } catch (error) {
    console.log('Ошибка энпоинта при удалении вопроса',error)
  }
}