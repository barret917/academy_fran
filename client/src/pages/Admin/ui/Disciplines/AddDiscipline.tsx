import React, { useState } from 'react';
import { Modal, Form, Input, Button, Space, Upload, Typography } from 'antd';
import {
  MinusCircleOutlined,
  PlusOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import { UploadFile } from 'antd/lib';
import { uploadToMinio } from '@/shared/api';


interface AddDisciplineTypes {
  visible: boolean;
  onCancel: () => void;
  onAdd: (values: any) => void;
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
  const [previewImage, setPreviewImage] = useState('');

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();

      let mainImageUrl = '';
      if (mainImageList[0]?.originFileObj) {
        mainImageUrl = await uploadToMinio(
          mainImageList[0].originFileObj as File,
        );
      }

      const uploadedUrls = await Promise.all(
        fileList.map(async (file) => {
          const fileObj = file.originFileObj as File;
          return await uploadToMinio(fileObj);
        }),
      );

      const dataToSend = {
        ...values,
        mainImage: mainImageUrl || null,
        images: uploadedUrls,
      };

      onAdd(dataToSend);

      form.resetFields();
      setFileList([]);
      setMainImageList([]);
      onCancel();
    } catch (error) {
      console.error('Ошибка при сохранении:', error);
    }
  };

  return (
    <Modal
      title=""
      open={visible}
      onCancel={onCancel}
      footer={null}
      centered
      width={900}>
      <div style={styles.container}>
        <Title level={4} style={styles.title}>
          Форма добавления дисциплины
        </Title>
        <Form
          form={form}
          onFinish={handleSubmit}
          layout="vertical"
          style={styles.form}>
          <Form.Item name="mainImage" label="Главное изображение">
            <Upload
              listType="picture-card"
              fileList={mainImageList}
              beforeUpload={() => false}
              onPreview={(file) => {
                const src =
                  file.url || URL.createObjectURL(file.originFileObj as File);
                setPreviewImage(src);
                setPreviewVisible(true);
              }}
              onChange={({ fileList }) => {
                setMainImageList(fileList.slice(-1));
              }}
              onRemove={() => setMainImageList([])}
              accept="image/*">
              {mainImageList.length === 0 && (
                <div>
                  <UploadOutlined />
                  <div style={{ marginTop: 8 }}>Загрузить</div>
                </div>
              )}
            </Upload>
          </Form.Item>

          <Form.Item
            name="name"
            label="Дисциплина"
            rules={[
              { required: true, message: 'Введите название дисциплины!' },
            ]}>
            <Input placeholder="Введите название" />
          </Form.Item>

          <Form.Item
            name="duration"
            label="Продолжительность занятия"
            rules={[{ required: true, message: 'Введите продолжительность!' }]}>
            <Input placeholder="Например, 3 часа" />
          </Form.Item>

          <Form.Item
            name="description"
            label="Описание"
            rules={[{ required: true, message: 'Введите описание курса!' }]}>
            <Input.TextArea rows={3} placeholder="Краткое описание курса" />
          </Form.Item>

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
                        { required: true, message: 'Введите преимущество!' },
                      ]}
                      style={{ flex: 1, width: '420px' }}>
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
                  icon={<PlusOutlined />}>
                  Добавить преимущество
                </Button>
              </>
            )}
          </Form.List>

          <Form.Item
            name="priceIndividual"
            label="Цена за индивидуальное занятие">
            <Input placeholder="Например 4000" />
          </Form.Item>

          <Form.Item name="priceGroup" label="Цена за групповое занятие">
            <Input placeholder="Например 2000" />
          </Form.Item>

          <Form.Item name="priceCourse" label="Цена за весь курс">
            <Input placeholder="Например 30000" />
          </Form.Item>

          <Form.Item name="images" label="Загрузить изображения">
            <Upload
              fileList={fileList}
              beforeUpload={() => false}
              onChange={({ fileList }) => setFileList(fileList)}
              multiple
              listType="picture"
              accept="image/*">
              <Button icon={<UploadOutlined />}>Выберите файлы</Button>
            </Upload>
          </Form.Item>

          <Button type="primary" htmlType="submit" style={styles.submitButton}>
            Добавить дисциплину
          </Button>
        </Form>
        <Modal
          open={previewVisible}
          footer={null}
          onCancel={() => setPreviewVisible(false)}>
          <img alt="Превью" style={{ width: '100%' }} src={previewImage} />
        </Modal>
      </div>
    </Modal>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: '20px',
    background: '#fff',
    borderRadius: '8px',
    maxWidth: '500px',
    margin: 'auto',
  },
  title: {
    textAlign: 'center',
    marginBottom: '20px',
  },
  form: {
    width: '100%',
  },
  label: {
    fontWeight: 'bold',
    marginBottom: '10px',
    display: 'block',
  },
  space: {
    display: 'flex',
    alignItems: 'center',
    width: '100%',
    gap: '10px',
  },
  icon: {
    color: 'red',
    fontSize: '18px',
    cursor: 'pointer',
  },
  submitButton: {
    width: '100%',
    marginTop: '20px',
  },
};

export default AddDiscipline;
