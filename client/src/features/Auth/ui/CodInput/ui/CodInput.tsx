import { useState, useRef, forwardRef, useImperativeHandle } from 'react';
import { Form, message } from 'antd';
import { FormAnt, Container, TitleForm, CodeInput } from './OTPInput.styled';
import { confirmCode } from '@/shared/api/endpoints';
import { useUserStore } from '@/entities/User/model';


interface OTPInputProps {
  length?: number;

  formChange: React.Dispatch<
    React.SetStateAction<
      | 'Вход'
      | 'Регистрация'
      | 'Почта для восстановления'
      | 'Новый пароль'
      | 'Код подтверждения'
    >
  >;

  btnChange: React.Dispatch<
    React.SetStateAction<
      | 'Войти'
      | 'Зарегистрироваться!'
      | 'Изменить пароль'
      | 'Восстановить'
      | 'Отправить код'
    >
  >;
}



export const OTPInput = forwardRef(
  ({ btnChange,formChange,length = 6 }: OTPInputProps, ref) => {
    const [form] = Form.useForm();
    const [code, setCode] = useState<string[]>(Array(length).fill(''));
    const inputsRef = useRef<(HTMLInputElement | null)[]>([]);
    const email=useUserStore((state)=>state.userEmail)
   

    useImperativeHandle(ref, () => ({
      submitForm: () => {
        form.submit();
      },
    }));

    const handleChange = (index: number, value: string) => {
      if (/^\d$/.test(value) || value === '') {
        const newCode = [...code];
        newCode[index] = value;
        setCode(newCode);

       
        if (value !== '' && index < length - 1) {
          inputsRef.current[index + 1]?.focus();
        }
      }
    };

    const handleKeyDown = (
      index: number,
      e: React.KeyboardEvent<HTMLInputElement>,
    ) => {
      if (e.key === 'Backspace' && code[index] === '' && index > 0) {
        inputsRef.current[index - 1]?.focus();
      }
    };

    const handleSubmit = async () => {
      const verificationCode = code.join('');
      if (verificationCode.length !== length) {
        return message.error('Введите полный код');
      }

      try {
        const response = await confirmCode({ email, code: verificationCode });
        if (response.success) {
          message.success('Email подтверждён!');
          formChange("Вход")
          btnChange("Войти")
        } else {
          message.error(response.message || 'Неверный код');
        }
      } catch (error) {
        message.error('Ошибка сервера');
      }
    };

    return (
      <div>
        <TitleForm>КОД ПОДТВЕРЖДЕНИЯ ОТПРАВЛЕН НА ПОЧТУ</TitleForm>
        <FormAnt form={form} onFinish={handleSubmit}>
          <Container>
            {code.map((digit, index) => (
              <CodeInput
                key={index}
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                ref={(el) => (inputsRef.current[index] = el)}
              />
            ))}
          </Container>
        </FormAnt>
      </div>
    );
  },
);

export default OTPInput;
