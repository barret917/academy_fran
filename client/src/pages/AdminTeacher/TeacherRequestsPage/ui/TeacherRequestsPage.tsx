import { useEffect, useState } from "react";
import {
  Table,
  Tag,
  Button,
  message,
  Typography,
  Spin,
  Badge,
  Card,
} from "antd";
import { CheckOutlined } from "@ant-design/icons";
import axios from "axios";
import { useUserStore } from "@/entities/User/model";
import {
  ActionsContainer,
  RequestCard,
  StyledContainer,
<<<<<<< HEAD
} from "./TeacherRequestsPage.styled";
import { getAllTeachers, getAllEnrollMents } from "@/shared/api/endpoints";
=======
} from './TeacherRequestsPage.styled';
import { getAllTeachers, getAllEnrollMents, changeEnrollMent } from '@/shared/api/endpoints';
>>>>>>> 22ef78b (Коммит перед переходом на гитхаб)

const { Title, Text } = Typography;

interface Enrollment {
  id: number;
  studentName: string;
  course: string;
  date: string;
  time: string;
  status: string;
  message: string;
  enrollmentData: {
    status: string;
    teacherId: number | null;
    student?: {
      firstName?: string;
      lastName?: string;
    };
    discipline?: {
      name?: string;
    };
    startDate?: string;
    startTime?: string;
  };
}

const BACKEND_LINK = import.meta.env.VITE_API_URL;

const TeacherRequestsPage = () => {
  const [requests, setRequests] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentTeacher, setCurrentTeacher] = useState<any>(null);
  const { user } = useUserStore();
  const [idTeacher, setIdTeacher] = useState();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [teachers, enrollments] = await Promise.all([
          getAllTeachers(),
          getAllEnrollMents(),
        ]);

        const foundTeacher = teachers.find((t: any) => t.userId === user.id);
        console.log(foundTeacher)
        setIdTeacher(foundTeacher);//айдишник нашего учителя
        if (!foundTeacher) {
          message.warning("Вы не зарегистрированы как преподаватель");
          return;
        }
        setCurrentTeacher(foundTeacher);

        const teacherEnrollments = enrollments.filter(
          (e: any) =>
            e.disciplineId === foundTeacher.disciplineId &&
            (e.status === "pending" || e.teacherId === foundTeacher.id)
        );

        const formattedRequests = teacherEnrollments.map((enrollment: any) => ({
          id: enrollment.id,
          enrollmentData: enrollment,
          studentName:
            `${enrollment.student?.firstName || ""} ${
              enrollment.student?.lastName || ""
            }`.trim() || "Неизвестный студент",
          course: enrollment.discipline?.name || "Не указано",
          date: enrollment.startDate
            ? new Date(enrollment.startDate).toLocaleDateString()
            : "Дата не указана",
          time: enrollment.startTime || "Время не указано",
          status: enrollment.status || "pending",
          message: enrollment.message || "Без сообщения",
        }));

        setRequests(formattedRequests);
      } catch (error) {
        console.error("Ошибка при загрузке данных:", error);
        message.error("Не удалось загрузить данные о заявках");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user.id]);

  const updateEnrollmentStatus = async (
    enrollmentId: number,
    newStatus: "accepted" | "rejected"
  ) => {
    if (!currentTeacher) {
      message.warning("Преподаватель не найден");
      return;
    }
    try {

      setLoading(true);
<<<<<<< HEAD
      const endpoint = `${BACKEND_LINK}/api/enrollments/${enrollmentId}/${
        newStatus === "accepted" ? "accept" : "reject"
=======

      const endpoint = `${enrollmentId}/${
        newStatus === 'accepted' ? 'accept' : 'reject'
>>>>>>> 22ef78b (Коммит перед переходом на гитхаб)
      }`;

      await changeEnrollMent(endpoint, { teacherId: currentTeacher.id });

      setRequests((prev) =>
        prev.map((request) =>
          request.id === enrollmentId
            ? {
                ...request,
                status: newStatus,
                enrollmentData: {
                  ...request.enrollmentData,
                  status: newStatus,
                  teacherId: currentTeacher.id,
                },
              }
            : request
        )
      );

      message.success(
        `Заявка успешно ${newStatus === "accepted" ? "принята" : "отклонена"}`
      );
    } catch (error) {
      console.error("Ошибка при изменении статуса:", error);
      message.error(
        `Не удалось ${
          newStatus === "accepted" ? "принять" : "отклонить"
        } заявку`
      );
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "accepted":
        return "green";
      case "rejected":
        return "red";
      default:
        return "orange";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "accepted":
        return "Принята";
      case "rejected":
        return "Отклонена";
      default:
        return "Ожидает решения";
    }
  };
  const renderActions = (record: Enrollment) => {
    if (record.status !== "pending") return null;

    return (
      <ActionsContainer>
        <Button
          type="primary"
          icon={<CheckOutlined />}
          onClick={() => updateEnrollmentStatus(record.id, "accepted")}
          loading={loading}
        >
          Принять
        </Button>
      </ActionsContainer>
    );
  };

  const columns = [
    {
      title: "Студент",
      dataIndex: "studentName",
      key: "studentName",
    },
    {
      title: "Курс",
      dataIndex: "course",
      key: "course",
    },
    {
      title: "Дата",
      dataIndex: "date",
      key: "date",
    },
    {
      title: "Время",
      dataIndex: "time",
      key: "time",
    },
    {
      title: "Статус",
      key: "status",
      render: (_: any, record: Enrollment) => (
        <Tag color={getStatusColor(record.status)}>
          {getStatusText(record.status)}
        </Tag>
      ),
    },
    {
      title: "Действия",
      key: "actions",
      render: (_: any, record: Enrollment) => renderActions(record),
    },
  ];

  const pendingRequests = requests.filter((req) => req.status === "pending");
  const processedRequests = requests.filter((req) => req.status !== "pending");

  if (!currentTeacher) {
    return (
      <StyledContainer>
        <Spin fullscreen/>
      </StyledContainer>
    );
  }

  return (
    <StyledContainer>
      <Title level={2}>Заявки на уроки</Title>

      <div style={{ marginBottom: "24px" }}>
        <Title level={4} style={{ marginBottom: "16px" }}>
          Новые заявки{" "}
          <Badge
            count={pendingRequests.length}
            style={{ backgroundColor: "#faad14" }}
          />
        </Title>

        {pendingRequests.length > 0 ? (
          pendingRequests.map((request) => (
            <RequestCard key={request.id}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div>
                  <Title level={5} style={{ marginBottom: "4px" }}>
                    {request.studentName}
                  </Title>
                  <Text strong>{request.course}</Text>
                  <div style={{ margin: "8px 0" }}>
                    <Text type="secondary">
                      {request.date}, {request.time}
                    </Text>
                  </div>
                  <Text>{request.message}</Text>
                </div>
                {renderActions(request)}
              </div>
            </RequestCard>
          ))
        ) : (
          <Card>
            <Text type="secondary">Новых заявок нет</Text>
          </Card>
        )}
      </div>

      <div>
        <Title level={4} style={{ marginBottom: "16px" }}>
          Обработанные заявки
        </Title>
        <Table
          columns={columns}
          dataSource={processedRequests}
          rowKey="id"
          pagination={{ pageSize: 5 }}
          loading={loading}
        />
      </div>
    </StyledContainer>
  );
};

export default TeacherRequestsPage;
