import { useEffect, useState } from "react";
import { Table, Button, Popconfirm, Tag, Typography, Card, Badge } from "antd";
import axios from "axios";
import EnrollmentDetails from "./EnrollmentDetails";
import {
  ClockCircleOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
} from "@ant-design/icons";

const { Text, Title } = Typography;

interface Enrollment {
  id: number;
  status: string;
  classType: string;
  discipline: {
    id: number;
    name: string;
    description?: string;
  };
  student: {
    id: number;
    firstName: string;
    lastName: string;
    phone: string;
  };
  teacher?: {
    id: number;
    name: string;
    phone: string;
    email: string;
  };
  startDate: string;
  startTime: string;
  lessonsCount: number;
  peopleCount?: number[]; // Сделано опциональным
  enrollmentDate: string;
  teacher_id?: number;
}

const EnrollmentList = () => {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedEnrollment, setSelectedEnrollment] =
    useState<Enrollment | null>(null);
  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  console.log(enrollments);
  const BACKEND_LINK = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchEnrollments = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${BACKEND_LINK}/api/enrollments`);
        setEnrollments(response.data);
      } catch (error) {
        console.error("Ошибка при получении данных", error);
      } finally {
        setLoading(false);
      }
    };
    fetchEnrollments();
  }, []);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge status="processing" text="Ожидает подтверждения" />;
      case "accepted":
        return <Badge status="success" text="Принята" />;
      case "rejected":
        return <Badge status="error" text="Отклонена" />;
      case "completed":
        return <Badge status="default" text="Завершена" />;
      default:
        return <Badge status="warning" text={status} />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <ClockCircleOutlined style={{ color: "#faad14" }} />;
      case "accepted":
        return <CheckCircleOutlined style={{ color: "#52c41a" }} />;
      case "rejected":
        return <CloseCircleOutlined style={{ color: "#ff4d4f" }} />;
      default:
        return null;
    }
  };

  const columns = [
    {
      title: "Студент",
      key: "student",
      render: (record: Enrollment) => (
        <Text strong>
          {record.student?.firstName} {record.student?.lastName}
        </Text>
      ),
    },
    {
      title: "Дисциплина",
      key: "discipline",
      render: (record: Enrollment) => (
        <Tag color="blue">{record.discipline?.name}</Tag>
      ),
    },
    {
      title: "Дата и время",
      key: "datetime",
      render: (record: Enrollment) => (
        <div>
          <div>{new Date(record.startDate).toLocaleDateString()}</div>
          <Text type="secondary">{record.startTime}</Text>
        </div>
      ),
    },
    {
      title: "Статус",
      key: "status",
      render: (record: Enrollment) => (
        <Card size="small" style={{ width: 300 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {getStatusIcon(record.status)}
            <div>
              {getStatusBadge(record.status)}
              {record.status === "accepted" && record.teacher && (
                <div style={{ marginTop: 4 }}>
                  <Text type="secondary">Преподаватель: </Text>
                  <Text strong>{record.teacher.name}</Text>
                </div>
              )}
            </div>
          </div>
        </Card>
      ),
    },
    {
      title: "Действия",
      key: "actions",
      render: (record: Enrollment) => (
        <div style={{ display: "flex", gap: 8 }}>
          <Button
            type="primary"
            size="small"
            onClick={() => {
              setSelectedEnrollment(record);
              setIsViewModalVisible(true);
            }}
          >
            Подробнее
          </Button>
          <Popconfirm
            title="Вы уверены, что хотите удалить заявку?"
            onConfirm={() => handleDelete(record.id)}
            okText="Да"
            cancelText="Нет"
          >
            <Button danger size="small">
              Удалить
            </Button>
          </Popconfirm>
        </div>
      ),
    },
  ];

  const handleDelete = async (id: number) => {
    try {
      await axios.delete(`${BACKEND_LINK}/api/enrollments/${id}`);
      setEnrollments((prev) => prev.filter((e) => e.id !== id));
    } catch (error) {
      console.error("Ошибка при удалении заявки", error);
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <Title level={3} style={{ marginBottom: 24 }}>
        Список заявок
      </Title>

      <Table
        dataSource={enrollments}
        columns={columns}
        rowKey="id"
        loading={loading}
        pagination={{ pageSize: 10 }}
        bordered
      />

      {selectedEnrollment && (
        <EnrollmentDetails
          enrollment={{
            ...selectedEnrollment,
            peopleCount: selectedEnrollment.peopleCount || [], // Установка значения по умолчанию
          }}
          visible={isViewModalVisible}
          onClose={() => {
            setIsViewModalVisible(false);
            setSelectedEnrollment(null);
          }}
        />
      )}
    </div>
  );
};

export default EnrollmentList;
