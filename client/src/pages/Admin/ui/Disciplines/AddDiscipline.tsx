import React, { useState, useCallback } from "react";
import {
  Modal,
  Form,
  Input,
  Button,
  Space,
  Upload,
  Typography,
  message,
} from "antd";
import {
  MinusCircleOutlined,
  PlusOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import type { UploadFile } from "antd";
import axios from "axios";

interface AddDisciplineTypes {
  visible: boolean;
  onCancel: () => void;
  onAdd: (values: any) => Promise<void> | void;
}

const { Title } = Typography;

const AddDiscipline: React.FC<AddDisciplineTypes> = ({
  visible,
  onCancel,
  onAdd,
}) => {
  const [form] = Form.useForm();
  const [mainImageList, setMainImageList] = useState<UploadFile[]>([]);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePreview = useCallback((file: UploadFile) => {
    const src =
      file.url ||
      (file.originFileObj && URL.createObjectURL(file.originFileObj));
    if (src) {
      setPreviewImage(src);
      setPreviewVisible(true);
    }
  }, []);

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const values = await form.validateFields();

      // Преобразуем цены в числа
      const numericValues = {
        ...values,
        priceIndividual: Number(values.priceIndividual),
        priceGroup: Number(values.priceGroup),
        priceCourse: Number(values.priceCourse),
      };

      // Валидация файлов перед загрузкой
      const validateFile = (file: File) => {
        const MAX_SIZE = 5 * 1024 * 1024; // 5MB
        const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/jpg"];

        if (file.size > MAX_SIZE) {
          throw new Error(
            `Файл ${file.name} слишком большой (макс. ${
              MAX_SIZE / 1024 / 1024
            }MB)`
          );
        }

        if (!ALLOWED_TYPES.includes(file.type)) {
          throw new Error(`Неподдерживаемый формат файла: ${file.name}`);
        }
      };

      // Создаем FormData для отправки файлов
      const formData = new FormData();

      // Добавляем основные данные
      formData.append("name", numericValues.name);
      formData.append("duration", numericValues.duration);
      formData.append("description", numericValues.description);
      formData.append("benefits", JSON.stringify(numericValues.benefits));
      formData.append(
        "priceIndividual",
        numericValues.priceIndividual.toString()
      );
      formData.append("priceGroup", numericValues.priceGroup.toString());
      formData.append("priceCourse", numericValues.priceCourse.toString());

      // Добавляем главное изображение
      if (mainImageList[0]?.originFileObj) {
        const file = mainImageList[0].originFileObj as File;
        validateFile(file);
        formData.append("mainImage", file);
      }

      // Добавляем дополнительные изображения
      fileList.forEach((file) => {
        if (file.originFileObj) {
          validateFile(file.originFileObj);
          formData.append("images", file.originFileObj);
        }
      });

      // Отправляем данные на сервер
      await onAdd(formData);

      message.success("Дисциплина успешно добавлена");
      form.resetFields();
      setFileList([]);
      setMainImageList([]);
      onCancel();
    } catch (error: any) {
      console.error("Ошибка при сохранении:", error);
      if (error.message && !error.message.includes("Ошибка загрузки")) {
        message.error(error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    form.resetFields();
    setFileList([]);
    setMainImageList([]);
    onCancel();
  };

  // Функция для проверки файлов перед добавлением в список
  const beforeUpload = (file: File) => {
    const isImage = file.type.startsWith("image/");
    if (!isImage) {
      message.error("Можно загружать только изображения!");
      return Upload.LIST_IGNORE;
    }
    return false;
  };

  return (
    <Modal
      title=""
      open={visible}
      onCancel={handleCancel}
      footer={null}
      centered
      width={900}
      destroyOnClose
    >
      <div style={styles.container}>
        <Title level={4} style={styles.title}>
          Форма добавления дисциплины
        </Title>
        <Form
          form={form}
          onFinish={handleSubmit}
          layout="vertical"
          style={styles.form}
        >
          {/* Главное изображение */}
          <Form.Item
            label="Главное изображение"
            extra="Рекомендуемый размер: 800x600px. Макс. размер: 5MB"
          >
            <Upload
              listType="picture-card"
              fileList={mainImageList}
              beforeUpload={beforeUpload}
              onPreview={handlePreview}
              onChange={({ fileList }) => setMainImageList(fileList.slice(-1))}
              onRemove={() => setMainImageList([])}
              accept="image/*"
              maxCount={1}
            >
              {mainImageList.length === 0 && (
                <div>
                  <UploadOutlined />
                  <div style={{ marginTop: 8 }}>Загрузить</div>
                </div>
              )}
            </Upload>
          </Form.Item>

          {/* Основные поля формы */}
          <Form.Item
            name="name"
            label="Название дисциплины"
            rules={[
              { required: true, message: "Введите название дисциплины!" },
            ]}
          >
            <Input placeholder="Введите название" />
          </Form.Item>

          <Form.Item
            name="duration"
            label="Продолжительность занятия"
            rules={[{ required: true, message: "Введите продолжительность!" }]}
          >
            <Input placeholder="Например, 3 часа" />
          </Form.Item>

          <Form.Item
            name="description"
            label="Описание"
            rules={[{ required: true, message: "Введите описание курса!" }]}
          >
            <Input.TextArea rows={3} placeholder="Краткое описание курса" />
          </Form.Item>

          {/* Преимущества */}
          <Form.List name="benefits">
            {(fields, { add, remove }) => (
              <>
                <label style={styles.label}>Преимущества</label>
                {fields.map(({ key, name, ...restField }) => (
                  <Space key={key} style={styles.space} align="baseline">
                    <Form.Item
                      {...restField}
                      name={name}
                      rules={[
                        { required: true, message: "Введите преимущество!" },
                      ]}
                      style={{ flex: 1, width: "420px" }}
                    >
                      <Input placeholder="Введите преимущество" />
                    </Form.Item>
                    <MinusCircleOutlined
                      onClick={() => remove(name)}
                      style={styles.icon}
                    />
                  </Space>
                ))}
                <Button
                  type="dashed"
                  onClick={() => add()}
                  block
                  icon={<PlusOutlined />}
                >
                  Добавить преимущество
                </Button>
              </>
            )}
          </Form.List>

          {/* Цены */}
          <Space direction="vertical" style={{ width: "100%" }}>
            <Form.Item
              name="priceIndividual"
              label="Цена за индивидуальное занятие"
              rules={[
                { required: true, message: "Введите цену!" },
                {
                  validator: (_, value) => {
                    if (value && isNaN(Number(value))) {
                      return Promise.reject("Введите число!");
                    }
                    return Promise.resolve();
                  },
                },
              ]}
            >
              <Input type="number" placeholder="Введите цену" />
            </Form.Item>

            <Form.Item
              name="priceGroup"
              label="Цена за групповое занятие"
              rules={[
                { required: true, message: "Введите цену!" },
                {
                  validator: (_, value) => {
                    if (value && isNaN(Number(value))) {
                      return Promise.reject("Введите число!");
                    }
                    return Promise.resolve();
                  },
                },
              ]}
            >
              <Input type="number" placeholder="Введите цену" />
            </Form.Item>

            <Form.Item
              name="priceCourse"
              label="Цена за курс"
              rules={[
                { required: true, message: "Введите цену!" },
                {
                  validator: (_, value) => {
                    if (value && isNaN(Number(value))) {
                      return Promise.reject("Введите число!");
                    }
                    return Promise.resolve();
                  },
                },
              ]}
            >
              <Input type="number" placeholder="Введите цену" />
            </Form.Item>
          </Space>

          {/* Дополнительные изображения */}
          <Form.Item
            label="Дополнительные изображения"
            extra="Макс. размер каждого файла: 5MB"
          >
            <Upload
              listType="picture-card"
              fileList={fileList}
              beforeUpload={beforeUpload}
              onPreview={handlePreview}
              onChange={({ fileList }) => setFileList(fileList)}
              accept="image/*"
              multiple
            >
              {fileList.length < 10 && (
                <div>
                  <UploadOutlined />
                  <div style={{ marginTop: 8 }}>Загрузить</div>
                </div>
              )}
            </Upload>
          </Form.Item>

          {/* Кнопки */}
          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit" loading={loading}>
                Сохранить
              </Button>
              <Button onClick={handleCancel}>Отмена</Button>
            </Space>
          </Form.Item>
        </Form>
      </div>
    </Modal>
  );
};

const styles = {
  container: {
    padding: "20px",
  },
  title: {
    marginBottom: "20px",
  },
  form: {
    maxWidth: "800px",
  },
  label: {
    display: "block",
    marginBottom: "8px",
  },
  space: {
    display: "flex",
    marginBottom: "8px",
  },
  icon: {
    fontSize: "20px",
    color: "#ff4d4f",
    cursor: "pointer",
  },
};

export default AddDiscipline;
