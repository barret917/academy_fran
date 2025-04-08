import { forwardRef, useImperativeHandle } from 'react';
import { Form, message } from 'antd';
import {
  FormAnt,
  Wrapper,
  FormItem,
  TitleForm,
  InputAnt,
} from './Recovery.styled';
import { forgotPassword } from '@/shared/api/endpoints';
import { useUserStore } from '@/entities/User/model';

export const Recovery = forwardRef((_, ref) => {
  const [form] = Form.useForm(); // Убрали generic <{ email: string }> для совместимости
  const setVisibleModalLogin = useUserStore(
    (state) => state.setVisibleModalLogin,
  );
  // Прокидываем управление формой через ref
  useImperativeHandle(ref, () => ({
    submitForm: () => {
      form.submit();
    },
  }));

  const handleRecovery = async (values: any) => {
    const response = await forgotPassword(values);
    if (response.success) {
      setVisibleModalLogin(false);
      message.success(
        'Ссылка для восстановления пароля отправлена вам на почту',
      );
    }
  };

  return (
    <Wrapper>
      <FormAnt form={form} onFinish={handleRecovery}>
        <TitleForm>Восстановление пароля</TitleForm>
        <FormItem
          name="email"
          rules={[{ required: true, message: 'Введите почту' }]}>
          <InputAnt
            placeholder="Введите почту"
            autoComplete="email"
            type="email"
          />
        </FormItem>
      </FormAnt>
    </Wrapper>
  );
});
