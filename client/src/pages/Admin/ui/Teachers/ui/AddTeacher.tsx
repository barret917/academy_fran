import React, { useEffect, useState } from "react";
import { Modal, Form, Input, Button, Select, Space, message } from "antd";
import { MinusCircleOutlined, PlusOutlined } from "@ant-design/icons";
import axios from "axios";
import CustomUpload from "@/shared/ui/CustomUpload/CustomUpload";

interface AddTeacherProps {
  visible: boolean;
  onCancel: () => void;
  onAdd: (teacher: any) => void;
}

interface Discipline {
  id: number;
  name: string;
}

interface TeacherFormValues {
  name: string;
  lastName: string;
  disciplineId: number;
  description: string;
  email: string;
  phone: string;
  achievements?: string[];
}

export const AddTeacher: React.FC<AddTeacherProps> = ({
  visible,
  onCancel,
  onAdd,
}) => {
  const [form] = Form.useForm<TeacherFormValues>();
  const [disciplines, setDisciplines] = useState<Discipline[]>([]);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const BACKEND_LINK = import.meta.env.VITE_API_URL;

  const handlePhotoUpload = (url: string) => {
    setPhotoUrl(url);
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const values = await form.validateFields();

      if (!photoUrl) {
        message.error("Пожалуйста, загрузите фотографию.");
        return;
      }

      const response = await axios.post(`${BACKEND_LINK}/api/teachers`, {
        ...values,
        photo: photoUrl,
      });

      if (response.status === 201) {
        message.success(
          "Преподаватель успешно добавлен. Данные для входа отправлены на email."
        );
        onAdd(response.data);
        form.resetFields();
        onCancel();
        setPhotoUrl(null);
      }
    } catch (error: any) {
      console.error("Ошибка при добавлении преподавателя:", error);

      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        message.error(error.response.data.message);
      } else {
        message.error("Не удалось добавить преподавателя");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchDisciplines = async () => {
      try {
        const response = await axios.get<Discipline[]>(
          `${BACKEND_LINK}/api/disciplines`
        );
        setDisciplines(response.data);
      } catch (error) {
        console.error("Ошибка при получении дисциплин:", error);
        message.error("Не удалось получить список дисциплин");
      }
    };

    if (visible) {
      fetchDisciplines();
      form.resetFields();
      setPhotoUrl(null);
    }
  }, [visible, form]);

  return (
    <Modal
      title="Добавить нового преподавателя"
      open={visible}
      onCancel={onCancel}
      footer={null}
      width={800}
      destroyOnClose
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        autoComplete="off"
      >
        <div style={{ marginBottom: 20 }}>
          <CustomUpload
            onUpload={handlePhotoUpload}
            initialImage={photoUrl}
            label="Фотография преподавателя"
          />
        </div>

        <Form.Item
          name="name"
          label="Имя"
          rules={[
            {
              required: true,
              message: "Пожалуйста, введите имя преподавателя",
            },
          ]}
        >
          <Input placeholder="Иван" />
        </Form.Item>

        <Form.Item
          name="lastName"
          label="Фамилия"
          rules={[
            {
              required: true,
              message: "Пожалуйста, введите фамилию преподавателя",
            },
          ]}
        >
          <Input placeholder="Иванов" />
        </Form.Item>

        <Form.Item
          name="disciplineId"
          label="Дисциплина"
          rules={[
            { required: true, message: "Пожалуйста, выберите дисциплину" },
          ]}
        >
          <Select
            placeholder="Выберите дисциплину"
            options={disciplines.map((item) => ({
              value: item.id,
              label: item.name,
            }))}
          />
        </Form.Item>

        <Form.Item
          name="description"
          label="Краткое описание"
          rules={[
            { required: true, message: "Пожалуйста, введите описание" },
            { max: 500, message: "Описание не должно превышать 500 символов" },
          ]}
        >
          <Input.TextArea
            rows={4}
            placeholder="Опыт работы, образование, специализация..."
          />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: "Пожалуйста, введите email" },
            { type: "email", message: "Пожалуйста, введите корректный email" },
          ]}
        >
          <Input placeholder="example@domain.com" />
        </Form.Item>

        <Form.Item
          name="phone"
          label="Телефон"
          rules={[
            { required: true, message: "Пожалуйста, введите телефон" },
            {
              pattern: /^[\d\s\-\+\(\)]+$/,
              message: "Пожалуйста, введите корректный номер телефона",
            },
          ]}
        >
          <Input placeholder="+7 (XXX) XXX-XX-XX" />
        </Form.Item>

        <Form.List name="achievements">
          {(fields, { add, remove }) => (
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", marginBottom: 8 }}>
                Достижения и квалификации
              </label>
              {fields.map(({ key, name, ...restField }) => (
                <Space
                  key={key}
                  style={{ display: "flex", marginBottom: 8 }}
                  align="baseline"
                >
                  <Form.Item
                    {...restField}
                    name={name}
                    style={{ flex: 1 }}
                    rules={[
                      {
                        required: true,
                        message: "Пожалуйста, введите достижение",
                      },
                      {
                        max: 200,
                        message: "Достижение не должно превышать 200 символов",
                      },
                    ]}
                  >
                    <Input placeholder="Например: Кандидат наук, 2020" />
                  </Form.Item>
                  <MinusCircleOutlined
                    onClick={() => remove(name)}
                    style={{ color: "#ff4d4f" }}
                  />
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

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            style={{ width: "100%", height: 40 }}
          >
            {loading ? "Добавление..." : "Добавить преподавателя"}
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};
