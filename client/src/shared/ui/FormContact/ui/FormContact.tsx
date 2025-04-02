import { useState } from 'react';
import { createQuestions} from '@/shared/api/endpoints';
import { Form, message } from 'antd';
import {
  FormContent,
  FormWrapper,
  ImageWrapper,
  StyledButton,
  StyledInput,
  Subtitle,
  Title,
} from './FormContact.styled';

const FormContact = () => {
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form] = Form.useForm();

  const handleSubmit = async (values: any) => {
    setIsSubmitting(true);
    try {
      const response = await createQuestions(values);
      if (!response) {
        message.error('Не удалось получить ответ от сервера');
        return;
      }
      if (response.status === 201) {
        setSuccessMessage('Форма отправлена успешно!');
        message.success('Ожидайте обратной связи :)');
        form.resetFields();
      }
    } catch (error) {
      console.error('Ошибка при отправке данных:', error);
      message.error('Ошибка при отправке данных');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <FormWrapper>
      <FormContent form={form} onFinish={handleSubmit}>
        <Title>ОСТАЛИСЬ ВОПРОСЫ?</Title>
        <Subtitle>
          Оставьте свои данные и мы свяжемся с вами в ближайшее время
        </Subtitle>
        <Form.Item name="name" required={true}>
          <StyledInput placeholder="Ваше имя" />
        </Form.Item>
        <Form.Item name="phone" required={true}>
          <StyledInput placeholder="Телефон" />
        </Form.Item>
        <Form.Item>
          <StyledButton
            htmlType="submit"
            type="primary"
            disabled={isSubmitting}>
            {isSubmitting ? 'Отправка...' : 'ОТПРАВИТЬ'}
          </StyledButton>
        </Form.Item>
        {successMessage && (
          <p style={{ color: 'green', marginTop: '10px', textAlign: 'center' }}>
            {successMessage}
          </p>
        )}
      </FormContent>
      <ImageWrapper />
    </FormWrapper>
  );
};

export default FormContact;
