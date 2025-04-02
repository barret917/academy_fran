import { forwardRef, useImperativeHandle } from 'react';
import { Form ,message} from 'antd';
import { FormAnt, StyledFormItem, Container, TitleForm, InputPassword, InputAnt } from './SignUp.styled';
import { register } from '@/shared/api/endpoints';
import { useUserStore } from '@/entities/User/model';


interface SignUpProps {
  onSuccessSignUp: () => void; 
}

interface SignUpFormValues {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
}

export const SignUp = forwardRef(({ onSuccessSignUp }: SignUpProps, ref) => {
  const [form] = Form.useForm<any>();
  const setUserEmail = useUserStore((state) => state.setUserEmail);

  useImperativeHandle(ref, () => ({
    submitForm: () => {
      form.submit();
    },
  }));


const handleSignUp = async (values: SignUpFormValues) => {
  try {
    setUserEmail(values.email);

    const { success, message } = await register(values);

    if (success) {
      onSuccessSignUp();
    } else {
      message.error(message); 
    }
  } catch (error: any) {
    console.error('Ошибка регистрации:', error);

    if (error.response && error.response.data && error.response.data.message) {
      message.error(error.response.data.message);
    } else {
      message.error('Ошибка сервера');
    }
  }
};


  return (
    <Container>
      <TitleForm>РЕГИСТРАЦИЯ</TitleForm>
      <FormAnt
        form={form}
        onFinish={(values) => handleSignUp(values as SignUpFormValues)}>
        <StyledFormItem
          name="email"
          rules={[{ required: true, message: 'Введите почту' }]}>
          <InputAnt placeholder="Почта" autoComplete='email' type='email'/>
        </StyledFormItem>

        <StyledFormItem
          name="password"
          rules={[{ required: true, message: 'Введите пароль' }]}
          hasFeedback>
          <InputPassword placeholder="Пароль" autoComplete='current-password'/>
        </StyledFormItem>

        <StyledFormItem
          name="confirmPassword"
          rules={[
            { required: true, message: 'Подтвердите пароль' },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue('password') === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error('Пароли не совпадают!'));
              },
            }),
          ]}>
          <InputPassword placeholder="Повторите пароль" autoComplete='current-password'/>
        </StyledFormItem>

        <StyledFormItem
          name="firstName"
          rules={[{ required: true, message: 'Введите имя' }]}>
          <InputAnt placeholder="Имя" autoComplete='given-name'/>
        </StyledFormItem>

        <StyledFormItem
          name="lastName"
          rules={[{ required: true, message: 'Введите фамилию' }]}>
          <InputAnt placeholder="Фамилия" autoComplete='family-name'/>
        </StyledFormItem>

        <StyledFormItem
          name="phone"
          rules={[
            { required: true, message: 'Введите телефон' },
            { pattern: /^[\d\s\-+()]{7,20}$/, message: 'Некорректный номер' },
          ]}>
          <InputAnt placeholder="Телефон" autoComplete='tel'/>
        </StyledFormItem>
      </FormAnt>
    </Container>
  );
});
