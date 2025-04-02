import { useState } from "react";
import { Card, Button, Modal, Upload, message } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { AddCertificateButton, CertificateCard, CertificateImage, CertificatesGrid, Container, Title } from "./ProfileCertificate.styled";

interface Certificate {
  id: number;
  imageUrl: string;
}

// Основной компонент
const ProfileCertificate = () => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);

  // Функция для открытия модального окна
  const showModal = () => {
    setIsModalVisible(true);
  };

  // Функция для закрытия модального окна
  const handleCancel = () => {
    setIsModalVisible(false);
  };

  // Функция для загрузки сертификата
  const handleUpload = (file: any) => {
    const reader = new FileReader();
    reader.onload = (e: any) => {
      const newCertificate = {
        id: Date.now(),
        imageUrl: e.target.result,
      };
      setCertificates([...certificates, newCertificate]);
      message.success("Сертификат успешно добавлен!");
      setIsModalVisible(false);
    };
    reader.readAsDataURL(file);
    return false; // Предотвращаем автоматическую загрузку
  };

  return (
    <Container>
      <Title>Мои сертификаты</Title>

      <CertificatesGrid>
        {certificates.map((certificate) => (
          <CertificateCard key={certificate.id}>
            <CertificateImage src={certificate.imageUrl} alt="Сертификат" />
          </CertificateCard>
        ))}

        <AddCertificateButton onClick={showModal}>
          <UploadOutlined /> Добавить сертификат
        </AddCertificateButton>
      </CertificatesGrid>

      <Modal
        title="Добавить сертификат"
        open={isModalVisible}
        onCancel={handleCancel}
        footer={null}
      >
        <Upload
          beforeUpload={handleUpload}
          accept="image/*"
          showUploadList={false}
        >
          <Button icon={<UploadOutlined />}>Загрузить сертификат</Button>
        </Upload>
      </Modal>
    </Container>
  );
};

export default ProfileCertificate;
