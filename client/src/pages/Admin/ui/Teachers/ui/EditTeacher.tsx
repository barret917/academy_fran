import React, { useState, useEffect } from "react";
import { Modal, Form, Input, Button, Select, Space } from "antd";
import { MinusCircleOutlined, PlusOutlined } from "@ant-design/icons";
import axios from "axios";
import CustomUpload from "@/shared/ui/CustomUpload/CustomUpload";

export const EditTeacher = ({ teacher, visible, onCancel, onUpdate }: any) => {
  const [form] = Form.useForm();
  const [discipline, setDiscipline] = useState<any>([]);
  const [photoUrl, setPhotoUrl] = useState<string>(teacher.photo || ""); // Инициализируем текущее фото
  const BACKEND_LINK = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchDisciplines = async () => {
      try {
        const response = await axios.get(`${BACKEND_LINK}/api/disciplines`);
        setDiscipline(response.data);
      } catch (error) {
        console.error("Ошибка при получении дисциплины:", error);
      }
    };
    fetchDisciplines();
  }, []);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const response = await axios.put(
        `${BACKEND_LINK}/api/teachers/${teacher.id}`,
        {
          ...values,
          photo: photoUrl,
        }
      );
      onUpdate(response.data);
      form.resetFields();
      onCancel();
    } catch (error) {
      console.error("Ошибка при обновлении преподавателя:", error);
    }
  };

  const handlePhotoUpload = (url: string) => {
    setPhotoUrl(url);
  };

  return (
    <Modal
      title="Редактировать преподавателя"
      open={visible}
      onCancel={onCancel}
      footer={null}
    >
      <Form form={form} initialValues={teacher} onFinish={handleSubmit}>
        <div style={{ marginBottom: "20px" }}>
          <CustomUpload
            onUpload={handlePhotoUpload}
            defaultUrl={photoUrl} 
            label={""}          />
        </div>

        <Form.Item name="name" label="Имя" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item
          name="disciplineId"
          label="Дисциплина"
          rules={[{ required: true }]}
        >
          <Select
            placeholder="Выберите дисциплину"
            options={discipline.map((item: any) => ({
              value: item.id,
              label: item.name,
            }))}
          />
        </Form.Item>
        <Form.Item
          name="email"
          label="Email"
          rules={[{ required: true, type: "email" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item name="phone" label="Телефон" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.List name="achievements">
          {(fields, { add, remove }) => (
            <div style={{ marginBottom: "20px" }}>
              {" "}
              <label>Достижения</label>
              {fields.map(({ key, name, ...restField }) => (
                <Space
                  key={key}
                  style={{ display: "flex", marginBottom: 8 }}
                  align="baseline"
                >
                  <Form.Item
                    {...restField}
                    name={name}
                    style={{ width: "450px" }}
                    rules={[{ required: true, message: "Введите достижения!" }]}
                  >
                    <Input placeholder="Введите достижения" />
                  </Form.Item>
                  <MinusCircleOutlined onClick={() => remove(name)} />
                </Space>
              ))}
              <Button
                type="dashed"
                onClick={() => add()}
                block
                icon={<PlusOutlined />}
              >
                Добавить достижение
              </Button>
            </div>
          )}
        </Form.List>

        <Button type="primary" htmlType="submit">
          Обновить
        </Button>
      </Form>
    </Modal>
  );
};
