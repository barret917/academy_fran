import { forwardRef, useImperativeHandle } from 'react';
import { Form } from 'antd';
import { FormAnt, Wrapper, FormItem, TitleForm ,InputAnt} from './Recovery.styled';


export const Recovery = forwardRef((_, ref) => {
  const [form] = Form.useForm(); // Убрали generic <{ email: string }> для совместимости

  // Прокидываем управление формой через ref
  useImperativeHandle(ref, () => ({
    submitForm: () => {
      form.submit();
    },
  }));

  const handleRecovery = async (values: any) => {
    console.log('Отправка запроса на восстановление пароля:', values);
  };

  return (
    <Wrapper>
      <FormAnt form={form} onFinish={handleRecovery}>
        <TitleForm>Восстановление пароля</TitleForm>
        <FormItem
          name="email"
          rules={[{ required: true, message: 'Введите почту' }]}>
          <InputAnt placeholder="Введите почту" autoComplete='email' type='email'/>
        </FormItem>
      </FormAnt>
    </Wrapper>
  );
});
