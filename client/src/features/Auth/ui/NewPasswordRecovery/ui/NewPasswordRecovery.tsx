import { forwardRef, useImperativeHandle } from 'react';
import { Form, message } from 'antd';
import { useUserStore } from '@/entities/User/model';
import { FormItem, TitleForm, Wrapper,InputPassword } from './NewPasswordRecovery.styled';
import { resetPassword } from '@/shared/api/endpoints';

interface FormValues {
  password: string;
  confirmPassword: string;
}

export const NewPasswordRecovery = forwardRef((_, ref) => {
  const [form] = Form.useForm<FormValues>();
  const setVisibleModalLogin=useUserStore((state)=>state.setVisibleModalLogin)

  useImperativeHandle(ref, () => ({
    submitForm: () => {
      form.submit();
    },
  }));

  const handleNewPassword = async (values: FormValues) => {
    const token = localStorage.getItem("reset-token");
    const {password}=values
    if (token) {
      const response = await resetPassword({ token,password });
      if (response.success) {
        setVisibleModalLogin(false);
        localStorage.removeItem("reset-token");
        message.success("Пароль успешно обновлен");
      }
    }
    
   
  };

  return (
    <Wrapper>
     
      <Form form={form} onFinish={handleNewPassword}>
        <TitleForm>Восстановление пароля</TitleForm>

     
        <FormItem
          name="password"
          rules={[
            { required: true, message: 'Введите новый пароль' },
            { min: 6, message: 'Пароль должен быть не менее 6 символов' },
          ]}>
          <InputPassword placeholder="Введите новый пароль" autoComplete='new-password'/>
        </FormItem>

        
        <FormItem
          name="confirmPassword"
          dependencies={['password']}
          rules={[
            { required: true, message: 'Подтвердите новый пароль' },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue('password') === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error('Пароли не совпадают!'));
              },
            }),
          ]}>
          <InputPassword placeholder="Повторите новый пароль" autoComplete='new-password'/>
        </FormItem>
      </Form>
    </Wrapper>
  );
});
