import { useState, forwardRef, useImperativeHandle,useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  TitleForm,
  MethodContainer,
  FormAnt,
  FormItemAnt,
  InputPassword,
  InputAnt,
 
} from "./Login.styled";
import { useForm } from "antd/es/form/Form";
import { message } from "antd";
import { useUserStore } from "@/entities/User/model";
import { useWindowSize } from "react-use";
import type { InputRef } from 'antd/es/input';



interface LoginFormValues {
  email: string;
  password: string;
}
export const Login = forwardRef((props, ref) => {
  const navigate = useNavigate();
  const [loginType, setLoginType] = useState<"email" | "phone">("phone");
  const [form] = useForm();
  const { setVisibleModalLogin, getUserEmail } = useUserStore();
  const [loading, setLoading] = useState(false);
  const { width } = useWindowSize();
  const formRef = useRef<InputRef>(null);

  useImperativeHandle(
    ref,
    () => ({
      submitForm: async () => {
        try {
          await form.submit();
        } catch (error) {
          console.error("Form submission error:", error);
        }
      },
    }),
    [form]
  );

  const handleLogin = async (values: LoginFormValues) => {
    setLoading(true);
    try {
      const response = await getUserEmail(values);

      if (!response?.success) {
        throw new Error(response?.message || "Ошибка авторизации");
      }

      const { accessToken, refreshToken, user } = response;

      if (!accessToken || !user) {
        throw new Error("Неполные данные авторизации");
      }

      // Навигация после успешного входа
      if (user.role === "admin") {
        navigate(`/profile/admin`);
      } else if (user.role === "teacher") {
        navigate(`/teacher/${user.id}`);
      } else {
        navigate(`/profile/${user.id}`);
      }

      setVisibleModalLogin(false);
      message.success("Успешный вход в систему");
    } catch (error: any) {
      console.error("Login error:", error);
      message.error(error.message || "Ошибка при входе");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    formRef.current?.focus()
  },[])

  return (
    <div>
      <TitleForm>{width <= 768 ? 'ВХОД' : 'ВХОД В ЛИЧНЫЙ КАБИНЕТ'}</TitleForm>
      <MethodContainer>{/* Ваши методы входа */}</MethodContainer>
      <div style={{ width: '100%' }}>
        <FormAnt
          form={form}
          layout="vertical"
          onFinish={handleLogin as (values: unknown) => void}>
          <FormItemAnt
            name="email"
            rules={[
              { required: true, message: 'Введите почту' },
              { type: 'email', message: 'Неверный формат email' },
            ]}>
            <InputAnt ref={formRef} placeholder="Почта" disabled={loading} autoComplete="email"/>
          </FormItemAnt>
          <FormItemAnt
            name="password"
            rules={[
              { required: true, message: 'Введите пароль' },
              { min: 6, message: 'Пароль должен быть не менее 6 символов' },
            ]}>
            <InputPassword placeholder="Пароль" disabled={loading} autoComplete="current-password"/>
          </FormItemAnt>
        </FormAnt>
      </div>
    </div>
  );
});
