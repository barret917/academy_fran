import { useEffect, useState } from 'react';
import {
  Modal,
  Form,
  Input,
  Button,
  Select,
  Upload,
  Image,
  message,
} from 'antd';
import { PlusOutlined, UploadOutlined } from '@ant-design/icons';
import type { UploadFile, UploadFileStatus } from 'antd/es/upload/interface';
import { uploadToMinio } from '@/shared/api';

const EditDiscipline = ({ discipline, visible, onCancel, onUpdate }: any) => {
  const [form] = Form.useForm();
  const [imageList, setImageList] = useState<UploadFile[]>([]);
  const [mainImage, setMainImage] = useState<UploadFile[]>([]);
  const [showAllImages, setShowAllImages] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [previewVisible, setPreviewVsible] = useState(false);

  useEffect(() => {
    if (discipline) {
      form.resetFields();
      form.setFieldsValue(discipline);

      const images = (discipline.images || []).map(
        (url: string, index: number) => ({
          uid: String(index),
          name: `image-${index}`,
          status: 'done',
          url,
        }),
      );
console.log(images)
    const main = discipline.mainImage
      ? [
          {
            uid: '-1',
            name: 'main-image',
            status: 'done' as UploadFileStatus, 
            url: discipline.mainImage,
          },
        ]
      : [];

console.log(main)
      setImageList(images);
      setMainImage(main);
    }
  }, [discipline, form]);

 const handleUploadChange = async ({
   fileList: newFileList,
 }: {
   fileList: UploadFile[];
 }) => {
   const updatedList = await Promise.all(
     newFileList.map(async (file) => {
       if (file.originFileObj && !file.url) {
         const uploadedUrl = await uploadToMinio(file.originFileObj as File);
         file.url = uploadedUrl;
       }
       return file;
     }),
   );

   setImageList(updatedList);
 };


  const handleRemove = (image: UploadFile) => {
    setImageList((prev) => prev.filter((item) => item.uid !== image.uid));
    return true;
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();

      const updatedDiscipline = {
        ...discipline,
        ...values,
        teacherIds: values.teacherIds || [],
        mainImage: mainImage[0]?.url || mainImage[0]?.thumbUrl || '',
        images: imageList.map((image) => image.url || image.thumbUrl),
        
      };
   
      onUpdate(updatedDiscipline);
      onCancel();
      
    } catch (error) {
      console.error('Ошибка при сохранении:', error);
      message.error('Не удалось сохранить изменения');
    }
  };

  return (
    <Modal
      title="Редактировать дисциплину"
      open={visible}
      onCancel={onCancel}
      footer={null}
      destroyOnClose>
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Form.Item
          name="name"
          label="Название дисциплины"
          rules={[{ required: true, message: 'Введите название' }]}>
          <Input />
        </Form.Item>

        <Form.Item
          name="duration"
          label="Продолжительность"
          rules={[{ required: true, message: 'Введите продолжительность' }]}>
          <Input />
        </Form.Item>

        <Form.Item
          name="description"
          label="Описание"
          rules={[{ required: true, message: 'Введите описание' }]}>
          <Input.TextArea />
        </Form.Item>

        <Form.Item name="teacherIds" label="Преподаватели">
          <Select mode="multiple" placeholder="Выберите преподавателей">
            <Select.Option value="Гасанов Ислам">Гасанов Ислам</Select.Option>
            <Select.Option value="Гасанов Рамазан">
              Гасанов Рамазан
            </Select.Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="priceIndividual"
          label="Цена за индивидуальное занятие">
          <Input placeholder="Например, 4000" />
        </Form.Item>

        <Form.Item name="priceGroup" label="Цена за групповое занятие">
          <Input placeholder="Например, 2000" />
        </Form.Item>

        <Form.Item name="priceCourse" label="Цена за весь курс">
          <Input placeholder="Например, 30000" />
        </Form.Item>

        <Form.Item label="Главное изображение">
          <Upload
            listType="picture-card"
            fileList={mainImage}
            beforeUpload={() => false}
            onChange={async ({ fileList }) => {
              const lastFile = fileList[fileList.length - 1];

              
              if (lastFile?.originFileObj) {
                const uploadedUrl = await uploadToMinio(
                  lastFile.originFileObj as File,
                );
                lastFile.url = uploadedUrl;
              }

              setMainImage(fileList.slice(-1)); 
            }}
            onRemove={() => setMainImage([])}
            onPreview={(file) => {
              const src =
                file.url || URL.createObjectURL(file.originFileObj as File);
              setPreviewImage(src);
              setPreviewVsible(true);
            }}
            accept="image/*">
            {mainImage.length === 0 && (
              <div>
                <UploadOutlined />
                <div style={{ marginTop: 8 }}>Загрузить</div>
              </div>
            )}
          </Upload>
        </Form.Item>

        <Form.Item label="Галерея изображений">
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {imageList.length < 6 && (
              <Upload
                listType="picture-card"
                showUploadList={false}
                beforeUpload={() => false}
                onChange={handleUploadChange}
                accept="image/*"
                multiple>
                <div
                  style={{
                    width: 100,
                    height: 100,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    border: '1px dashed #d9d9d9',
                    borderRadius: 8,
                  }}>
                  <PlusOutlined />
                </div>
              </Upload>
            )}

            {(showAllImages ? imageList : imageList.slice(0, 4)).map(
              (image, idx) => (
                <div
                  key={idx}
                  style={{
                    position: 'relative',
                    width: 100,
                    height: 100,
                    borderRadius: 8,
                    overflow: 'hidden',
                  }}>
                  <Image
                    src={image.url || (image.thumbUrl as string)}
                    alt={`image-${idx}`}
                    width={100}
                    height={100}
                    style={{ objectFit: 'cover', borderRadius: 8 }}
                    preview={true}
                  />
                  <Button
                    danger
                    size="small"
                    shape="circle"
                    style={{
                      position: 'absolute',
                      top: 4,
                      right: 4,
                      backgroundColor: 'rgba(255,255,255,0.8)',
                      border: 'none',
                    }}
                    onClick={() => handleRemove(image)}>
                    ✕
                  </Button>
                </div>
              ),
            )}
          </div>

          {imageList.length > 3 && (
            <div style={{ marginTop: 12 }}>
              <Button
                type="link"
                onClick={() => setShowAllImages(!showAllImages)}>
                {showAllImages
                  ? 'Скрыть лишние'
                  : `Показать все (${imageList.length})`}
              </Button>
            </div>
          )}
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" style={{ width: '100%' }}>
            Сохранить изменения
          </Button>
        </Form.Item>
      </Form>
      <Modal
        footer={null}
        open={previewVisible}
        onCancel={() => setPreviewVsible(false)}
        destroyOnClose={true}>
        <img src={previewImage} alt="Превью" style={{ width: '100%' }} />
      </Modal>
    </Modal>
  );
};

export default EditDiscipline;
