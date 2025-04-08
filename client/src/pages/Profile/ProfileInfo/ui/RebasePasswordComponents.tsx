import { Form, message } from 'antd';
import {
  Input,
  RebasePassword,
  TitlePassword,
} from './RebasePasswordComponents.styled';
import { Button } from '../ProfileInfo.styled';
import { useState } from 'react';
import { useUserStore } from '@/entities/User/model';
import { changePassword } from '@/shared/api/endpoints';

const RebasePasswordComponents = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const userToken = useUserStore((state) => state.accessToken);
  
 const onFinish = async (values: {
   oldPassword: string;
   newPassword: string;
   confirmPassword: string;
 }) => {
   if (values.newPassword !== values.confirmPassword) {
     message.error('Новые пароли не совпадают');
     return;
   }

   try {
     setLoading(true);

     const response = await changePassword({
       oldPassword: values.oldPassword,
       newPassword: values.newPassword,
       userToken,
     });

     if (response?.success) {
       message.success('Пароль успешно изменён');
       form.resetFields();
     }
   } catch (error: any) {
     const msg =
       error?.response?.data?.message ||
       error?.message ||
       'Ошибка при смене пароля';
     message.error(msg);
   } finally {
     setLoading(false);
   }
 };


  return (
    <RebasePassword>
      <TitlePassword>Изменение пароля</TitlePassword>
      <Form form={form} onFinish={onFinish} style={{ width: '100%' }}>
        <div>
          <Form.Item
            name="oldPassword"
            rules={[
              { required: true, message: 'Пожалуйста, введите старый пароль' },
            ]}>
            <Input.Password
              placeholder="Старый пароль"
              type="password"
              autoComplete="current-password"
            />
          </Form.Item>

          <Form.Item
            name="newPassword"
            rules={[
              { required: true, message: 'Пожалуйста, введите новый пароль' },
              { min: 6, message: 'Пароль должен быть не менее 6 символов' },
            ]}>
            <Input.Password
              placeholder="Новый пароль"
              type="password"
              autoComplete="new-password"
            />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            dependencies={['newPassword']}
            rules={[
              { required: true, message: 'Пожалуйста, подтвердите пароль' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('newPassword') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('Пароли не совпадают'));
                },
              }),
            ]}>
            <Input.Password
              placeholder="Повторите новый пароль"
              type="password"
              autoComplete="new-password"
            />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading}>
              Изменить пароль
            </Button>
          </Form.Item>
        </div>
      </Form>
    </RebasePassword>
  );
};

export default RebasePasswordComponents;
