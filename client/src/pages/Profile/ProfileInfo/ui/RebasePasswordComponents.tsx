import { Form, Button, message } from "antd";
import axios from "axios";
import {
  Input,
  RebasePassword,
  TitlePassword,
} from "./RebasePasswordComponents.styled";
import { InputContainer } from "../ProfileInfo.styled";
import { useState } from "react";
import { useUserStore } from "@/entities/User/model";

const RebasePasswordComponents = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const userToken = useUserStore((state) => state.accessToken);
  console.log(userToken);
  const onFinish = async (values: {
    oldPassword: string;
    newPassword: string;
    confirmPassword: string;
  }) => {
    if (values.newPassword !== values.confirmPassword) {
      message.error("Новые пароли не совпадают");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post(
        "http://localhost:3001/api/change-password",
        {
          oldPassword: values.oldPassword,
          newPassword: values.newPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${userToken}`,
          },
        }
      );

      if (response.data.success) {
        message.success("Пароль успешно изменён");
        form.resetFields();
      } else {
        message.error(response.data.message);
      }
    } catch (error: any) {
      message.error(error.response?.data?.message || "Ошибка при смене пароля");
    } finally {
      setLoading(false);
    }
  };

  return (
    <RebasePassword>
      <TitlePassword>Изменение пароля</TitlePassword>
      <Form form={form} onFinish={onFinish} style={{ width: "100%" }}>
        <InputContainer>
          <Form.Item
            name="oldPassword"
            rules={[
              { required: true, message: "Пожалуйста, введите старый пароль" },
            ]}
          >
            <Input
              placeholder="Старый пароль"
              type="password"
              autoComplete="current-password"
            />
          </Form.Item>

          <Form.Item
            name="newPassword"
            rules={[
              { required: true, message: "Пожалуйста, введите новый пароль" },
              { min: 6, message: "Пароль должен быть не менее 6 символов" },
            ]}
          >
            <Input
              placeholder="Новый пароль"
              type="password"
              autoComplete="new-password"
            />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            dependencies={["newPassword"]}
            rules={[
              { required: true, message: "Пожалуйста, подтвердите пароль" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("newPassword") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error("Пароли не совпадают"));
                },
              }),
            ]}
          >
            <Input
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
        </InputContainer>
      </Form>
    </RebasePassword>
  );
};

export default RebasePasswordComponents;
