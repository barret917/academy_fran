
import { useForm } from "antd/es/form/Form";
import { Form, message } from "antd";
import {
  StyledForm,
  StyledTitle,
  StyledSubtitle,
  StyledInput,
  SubmitButton,
  CheckboxImage,
  WrapperSuccess,
  WrapperForm,
  GradientInput,
} from "./ContactForm.style";
import { useState } from "react";
import Checkbox from "@assets/icons/checkBox.svg";
import { createQuestions } from "@/shared/api/endpoints";

export const ContactForm = () => {
  const [form] = useForm();
  const [isSubmited, setIsSubmited] = useState(true);

  const handleSubmit = async(values: any) => {
        try {
          const response = await createQuestions(values);
          if (!response) {
            message.error('Не удалось получить ответ от сервера');
            return;
          }
          if (response.status === 201) {
            message.success('Ожидайте обратной связи :)');
            form.resetFields();
          }
        } catch (error) {
          console.error('Ошибка при отправке данных:', error);
          message.error('Ошибка при отправке данных');
        }
  };

  return (
    <>
      {isSubmited ? (
        <WrapperForm>
          <StyledTitle>Оставьте свои данные</StyledTitle>
          <StyledSubtitle>Мы с вами свяжемся в течение 15 минут</StyledSubtitle>
          <StyledForm form={form} onFinish={handleSubmit} layout="vertical">
            <Form.Item
              name="name"
              rules={[{ required: true, message: "Пожалуйста, введите имя" }]}
            >
              <GradientInput>
                <StyledInput placeholder="Ваше имя" />
              </GradientInput>
            </Form.Item>

            <Form.Item
              name="phone"
              rules={[
                {
                  required: true,
                  message: "Введите номер телефона",
                },
                {
                  pattern: /^\+?[0-9]{10,15}$/,
                  message: "Неверный формат номера",
                },
              ]}
            >
              <GradientInput>
                <StyledInput placeholder="+7 900 123-45-67" />
              </GradientInput>
            </Form.Item>

            <Form.Item style={{ display: 'flex', justifyContent: 'center' }}>
              <SubmitButton type="primary" htmlType="submit">
                Отправить заявку
              </SubmitButton>
            </Form.Item>
          </StyledForm>
        </WrapperForm>
      ) : (
        <WrapperSuccess>
          <CheckboxImage src={Checkbox} />
          <StyledTitle>Спасибо!</StyledTitle>
          <StyledSubtitle>в ближайшее время мы с вами свяжемся</StyledSubtitle>
        </WrapperSuccess>
      )}
    </>
  );
};
