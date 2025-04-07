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
import { uploadToMinio } from "@/shared/api";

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

      // Валидация файлов перед загрузкой
      const validateFile = (file: File) => {
        const MAX_SIZE = 10 * 1024 * 1024; // 10MB
        const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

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

      // Загрузка главного изображения
      let mainImageUrl = "";
      if (mainImageList[0]?.originFileObj) {
        try {
          const file = mainImageList[0].originFileObj as File;
          validateFile(file);
          mainImageUrl = await uploadToMinio(file);
          message.success("Главное изображение загружено");
        } catch (error: any) {
          message.error(
            `Ошибка загрузки главного изображения: ${error.message}`
          );
          throw error;
        }
      }

      // Загрузка дополнительных изображений
      let uploadedUrls: string[] = [];
      if (fileList.length > 0) {
        try {
          uploadedUrls = await Promise.all(
            fileList.map(async (file) => {
              if (!file.originFileObj) return "";
              try {
                validateFile(file.originFileObj);
                const url = await uploadToMinio(file.originFileObj);
                return url;
              } catch (error) {
                console.error(`Ошибка загрузки файла ${file.name}:`, error);
                return "";
              }
            })
          );
          uploadedUrls = uploadedUrls.filter((url) => url !== "");
          message.success(`Загружено ${uploadedUrls.length} изображений`);
        } catch (error) {
          message.error("Ошибка загрузки дополнительных изображений");
          throw error;
        }
      }

      const dataToSend = {
        ...values,
        mainImage: mainImageUrl || null,
        images: uploadedUrls,
      };

      await onAdd(dataToSend);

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
            extra="Рекомендуемый размер: 800x600px. Макс. размер: 10MB"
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
          <Form.Item
            name="priceIndividual"
            label="Цена за индивидуальное занятие"
            rules={[{ pattern: /^\d+$/, message: "Введите корректную цену" }]}
          >
            <Input placeholder="Например 4000" addonAfter="₽" />
          </Form.Item>

          <Form.Item
            name="priceGroup"
            label="Цена за групповое занятие"
            rules={[{ pattern: /^\d+$/, message: "Введите корректную цену" }]}
          >
            <Input placeholder="Например 2000" addonAfter="₽" />
          </Form.Item>

          <Form.Item
            name="priceCourse"
            label="Цена за весь курс"
            rules={[{ pattern: /^\d+$/, message: "Введите корректную цену" }]}
          >
            <Input placeholder="Например 30000" addonAfter="₽" />
          </Form.Item>

          {/* Дополнительные изображения */}
          <Form.Item
            label="Дополнительные изображения"
            extra="Можно загрузить несколько изображений. Макс. размер каждого: 10MB"
          >
            <Upload
              fileList={fileList}
              beforeUpload={beforeUpload}
              onChange={({ fileList }) => setFileList(fileList)}
              multiple
              listType="picture"
              accept="image/*"
              onPreview={handlePreview}
            >
              <Button icon={<UploadOutlined />}>Выберите файлы</Button>
            </Upload>
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            style={styles.submitButton}
            loading={loading}
            disabled={loading}
          >
            Добавить дисциплину
          </Button>
        </Form>

        {/* Модальное окно превью */}
        <Modal
          open={previewVisible}
          footer={null}
          onCancel={() => setPreviewVisible(false)}
          width="80%"
        >
          <img alt="Превью" style={{ width: "100%" }} src={previewImage} />
        </Modal>
      </div>
    </Modal>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: "20px",
    background: "#fff",
    borderRadius: "8px",
    maxWidth: "500px",
    margin: "auto",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
  },
  form: {
    width: "100%",
  },
  label: {
    fontWeight: "bold",
    marginBottom: "10px",
    display: "block",
  },
  space: {
    display: "flex",
    alignItems: "center",
    width: "100%",
    gap: "10px",
  },
  icon: {
    color: "red",
    fontSize: "18px",
    cursor: "pointer",
  },
  submitButton: {
    width: "100%",
    marginTop: "20px",
  },
};

export default AddDiscipline;
