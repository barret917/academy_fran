import React from "react";
import { Modal, Descriptions, Tag, Typography, Divider, Avatar } from "antd";
import styled from "styled-components";
import {
  ClockCircleOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  CalendarOutlined,
  BookOutlined,
  TeamOutlined,
} from "@ant-design/icons";

const { Text, Title } = Typography;

const StyledModal = styled(Modal)`
  .ant-modal-content {
    border-radius: 8px;
    padding: 0;
  }

  .ant-modal-header {
    border-bottom: 1px solid #f0f0f0;
    padding: 16px 24px;
  }

  .ant-modal-body {
    padding: 24px;
  }

  .ant-modal-footer {
    border-top: 1px solid #f0f0f0;
    padding: 10px 16px;
  }
`;

const StyledDescriptions = styled(Descriptions)`
  .ant-descriptions-item-label {
    font-weight: 500;
    color: #595959;
    width: 160px;
  }

  .ant-descriptions-item-content {
    color: #262626;
  }
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
`;

const StatusTag = styled(Tag)`
  margin-left: 8px;
  font-weight: 500;
`;

interface EnrollmentDetailsProps {
  enrollment: {
    id: number;
    status: string;
    classType: string;
    discipline: {
      id: number;
      name: string;
      description?: string;
      duration?: string;
      mainImage?: string;
    };
    student: {
      id: number;
      firstName: string;
      lastName: string;
      phone: string;
      email?: string;
    };
    teacher?: {
      id: number;
      name: string;
      phone: string;
      email: string;
      photo?: string;
    };
    startDate: string;
    startTime: string;
    lessonsCount: number;
    peopleCount: number[];
    enrollmentDate: string;
    disciplineTitle?: string;
  };
  visible: boolean;
  onClose: () => void;
}

const EnrollmentDetails: React.FC<EnrollmentDetailsProps> = ({
  enrollment,
  visible,
  onClose,
}) => {
  const getStatusTag = () => {
    switch (enrollment.status) {
      case "pending":
        return (
          <Tag icon={<ClockCircleOutlined />} color="orange">
            Ожидает подтверждения
          </Tag>
        );
      case "accepted":
        return (
          <Tag icon={<CheckCircleOutlined />} color="green">
            Принята
          </Tag>
        );
      case "rejected":
        return (
          <Tag icon={<CloseCircleOutlined />} color="red">
            Отклонена
          </Tag>
        );
      case "completed":
        return <Tag color="blue">Завершена</Tag>;
      default:
        return <Tag>{enrollment.status}</Tag>;
    }
  };

  return (
    <StyledModal
      title={
        <div>
          <span>Детали заявки #{enrollment.id}</span>
          <StatusTag>{getStatusTag()}</StatusTag>
        </div>
      }
      open={visible}
      onCancel={onClose}
      footer={null}
      width={700}
    >
      <div style={{ marginBottom: 24 }}>
        <Title level={5} style={{ marginBottom: 16 }}>
          <BookOutlined style={{ marginRight: 8 }} />
          Информация о курсе
        </Title>
        <StyledDescriptions bordered column={1}>
          <Descriptions.Item label="Дисциплина">
            <Text strong>{enrollment?.discipline?.name}</Text>
            {enrollment?.discipline?.description && (
              <div style={{ marginTop: 4 }}>
                <Text type="secondary">
                  {enrollment?.discipline?.description}
                </Text>
              </div>
            )}
          </Descriptions.Item>
          <Descriptions.Item label="Тип занятий">
            <Tag color="blue">{enrollment.classType}</Tag>
          </Descriptions.Item>
          <Descriptions.Item label="Количество уроков">
            {enrollment.lessonsCount}
          </Descriptions.Item>
          <Descriptions.Item label="Количество людей">
            <TeamOutlined style={{ marginRight: 8 }} />
            {enrollment.peopleCount.join(", ")}
          </Descriptions.Item>
          <Descriptions.Item label="Дата начала">
            <CalendarOutlined style={{ marginRight: 8 }} />
            {new Date(enrollment.startDate).toLocaleDateString("ru-RU")}
          </Descriptions.Item>
          <Descriptions.Item label="Время занятий">
            <ClockCircleOutlined style={{ marginRight: 8 }} />
            {enrollment.startTime}
          </Descriptions.Item>
          <Descriptions.Item label="Дата подачи заявки">
            {new Date(enrollment.enrollmentDate).toLocaleDateString("ru-RU")}
          </Descriptions.Item>
        </StyledDescriptions>
      </div>

      <Divider />

      <div style={{ marginBottom: 24 }}>
        <Title level={5} style={{ marginBottom: 16 }}>
          <UserOutlined style={{ marginRight: 8 }} />
          Информация о студенте
        </Title>
        <UserInfo>
          <Avatar size="large" icon={<UserOutlined />} />
          <div>
            <Text strong>
              {enrollment.student.firstName} {enrollment.student.lastName}
            </Text>
            <div style={{ display: "flex", gap: 16, marginTop: 4 }}>
              <div>
                <PhoneOutlined style={{ marginRight: 4 }} />
                <Text type="secondary">{enrollment.student.phone}</Text>
              </div>
              {enrollment.student.email && (
                <div>
                  <MailOutlined style={{ marginRight: 4 }} />
                  <Text type="secondary">{enrollment.student.email}</Text>
                </div>
              )}
            </div>
          </div>
        </UserInfo>
      </div>

      {enrollment.teacher && (
        <>
          <Divider />
          <div>
            <Title level={5} style={{ marginBottom: 16 }}>
              <UserOutlined style={{ marginRight: 8 }} />
              Преподаватель
            </Title>
            <UserInfo>
              <Avatar
                size="large"
                icon={<UserOutlined />}
                src={enrollment.teacher.photo}
              />
              <div>
                <Text strong>{enrollment.teacher.name}</Text>
                <div style={{ display: "flex", gap: 16, marginTop: 4 }}>
                  <div>
                    <PhoneOutlined style={{ marginRight: 4 }} />
                    <Text type="secondary">{enrollment.teacher.phone}</Text>
                  </div>
                  <div>
                    <MailOutlined style={{ marginRight: 4 }} />
                    <Text type="secondary">{enrollment.teacher.email}</Text>
                  </div>
                </div>
              </div>
            </UserInfo>
          </div>
        </>
      )}
    </StyledModal>
  );
};

export default EnrollmentDetails;
