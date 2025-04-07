import React, { useState } from "react";
import { Layout, List, Avatar, Card, Tag, Divider, Typography } from "antd";
import styled from "styled-components";
import { Link, useParams } from "react-router-dom";

const { Header, Sider, Content } = Layout;
const { Title, Text } = Typography;

// Стилизованные компоненты
const StyledLayout = styled(Layout)`
  height: 100vh;
`;

const StyledHeader = styled(Header)`
  background: #fff;
  padding: 0 24px;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
  z-index: 1;
`;

const StyledSider = styled(Sider)`
  background: #fff;
  border-right: 1px solid #f0f0f0;
  overflow: auto;
`;

const StyledContent = styled(Content)`
  margin-left: 16px;
  padding: 24px;
  background: #fff;
  min-height: 280px;
`;

const StudentInfoCard = styled(Card)`
  .ant-card-head {
    border-bottom: none;
  }
`;

const CourseTag = styled(Tag)`
  margin-bottom: 8px;
`;

// Моковые данные
const mockStudents = [
  {
    id: 1,
    firstName: "Иван",
    lastName: "Иванов",
    photo: "https://randomuser.me/api/portraits/men/1.jpg",
    lessonsCount: 12,
    courses: [
      { name: "Математика", time: "Пн, Ср 15:00-16:30", attended: 8 },
      { name: "Физика", time: "Вт, Чт 14:00-15:30", attended: 4 },
    ],
    status: "paid",
  },
  {
    id: 2,
    firstName: "Мария",
    lastName: "Петрова",
    photo: "https://randomuser.me/api/portraits/women/2.jpg",
    lessonsCount: 8,
    courses: [{ name: "Литература", time: "Пн, Пт 10:00-11:30", attended: 6 }],
    status: "unpaid",
  },
  {
    id: 3,
    firstName: "Алексей",
    lastName: "Сидоров",
    photo: "https://randomuser.me/api/portraits/men/3.jpg",
    lessonsCount: 15,
    courses: [
      { name: "Программирование", time: "Вт, Чт 16:00-17:30", attended: 10 },
      { name: "Английский", time: "Ср, Пт 12:00-13:30", attended: 5 },
    ],
    status: "paid",
  },
  {
    id: 4,
    firstName: "Елена",
    lastName: "Кузнецова",
    photo: "https://randomuser.me/api/portraits/women/4.jpg",
    lessonsCount: 5,
    courses: [{ name: "Биология", time: "Пн, Ср 09:00-10:30", attended: 3 }],
    status: "paid",
  },
  {
    id: 5,
    firstName: "Дмитрий",
    lastName: "Смирнов",
    photo: "https://randomuser.me/api/portraits/men/5.jpg",
    lessonsCount: 20,
    courses: [
      { name: "Химия", time: "Вт, Чт 11:00-12:30", attended: 12 },
      { name: "Физика", time: "Пн, Ср 14:00-15:30", attended: 8 },
    ],
    status: "unpaid",
  },
  {
    id: 6,
    firstName: "Ольга",
    lastName: "Васильева",
    photo: "https://randomuser.me/api/portraits/women/6.jpg",
    lessonsCount: 7,
    courses: [{ name: "История", time: "Ср, Пт 15:00-16:30", attended: 5 }],
    status: "paid",
  },
  {
    id: 7,
    firstName: "Сергей",
    lastName: "Попов",
    photo: "https://randomuser.me/api/portraits/men/7.jpg",
    lessonsCount: 10,
    courses: [{ name: "География", time: "Вт, Чт 10:00-11:30", attended: 7 }],
    status: "paid",
  },
  {
    id: 8,
    firstName: "Анна",
    lastName: "Федорова",
    photo: "https://randomuser.me/api/portraits/women/8.jpg",
    lessonsCount: 14,
    courses: [
      { name: "Математика", time: "Пн, Ср 16:00-17:30", attended: 9 },
      { name: "Информатика", time: "Вт, Чт 13:00-14:30", attended: 5 },
    ],
    status: "unpaid",
  },
  {
    id: 9,
    firstName: "Павел",
    lastName: "Николаев",
    photo: "https://randomuser.me/api/portraits/men/9.jpg",
    lessonsCount: 6,
    courses: [{ name: "Английский", time: "Пн, Пт 14:00-15:30", attended: 4 }],
    status: "paid",
  },
  {
    id: 10,
    firstName: "Татьяна",
    lastName: "Михайлова",
    photo: "https://randomuser.me/api/portraits/women/10.jpg",
    lessonsCount: 18,
    courses: [
      { name: "Литература", time: "Вт, Чт 09:00-10:30", attended: 12 },
      { name: "Русский язык", time: "Ср, Пт 11:00-12:30", attended: 6 },
    ],
    status: "paid",
  },
];

const TeacherJournalPage = () => {
  const [selectedStudent, setSelectedStudent] = useState(mockStudents[0]);
  const { userId } = useParams();

  return (
    <StyledLayout>
      <StyledHeader>
        <Title level={3} style={{ margin: "16px 0" }}>
          Журнал учеников
        </Title>
      </StyledHeader>
      <Layout>
        <StyledSider width={300}>
          <List
            itemLayout="horizontal"
            dataSource={mockStudents}
            renderItem={(student) => (
              <List.Item
                onClick={() => setSelectedStudent(student)}
                style={{
                  cursor: "pointer",
                  backgroundColor:
                    selectedStudent.id === student.id ? "#f0f5ff" : "inherit",
                  padding: "12px 16px",
                }}
              >
                <List.Item.Meta
                  avatar={<Avatar src={student.photo} />}
                  title={`${student.firstName} ${student.lastName}`}
                  description={`Уроков: ${student.lessonsCount}`}
                />
              </List.Item>
            )}
          />
          <p style={{ marginLeft: "20px" }}>
            {" "}
            <Link to={`/teacher/${userId}`}>назад</Link>
          </p>
        </StyledSider>
        <Layout>
          <StyledContent>
            {selectedStudent && (
              <StudentInfoCard
                title={
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <Avatar size={64} src={selectedStudent.photo} />
                    <div style={{ marginLeft: 16 }}>
                      <Title level={4} style={{ marginBottom: 0 }}>
                        {selectedStudent.firstName} {selectedStudent.lastName}
                      </Title>
                      <Text type="secondary">
                        Всего уроков: {selectedStudent.lessonsCount}
                      </Text>
                    </div>
                    <Tag
                      color={
                        selectedStudent.status === "paid" ? "green" : "red"
                      }
                      style={{ marginLeft: "auto" }}
                    >
                      {selectedStudent.status === "paid"
                        ? "Оплачено"
                        : "Не оплачено"}
                    </Tag>
                  </div>
                }
                bordered={false}
              >
                <Divider orientation="left">Курсы</Divider>
                <div>
                  {selectedStudent.courses.map((course, index) => (
                    <div key={index} style={{ marginBottom: 16 }}>
                      <CourseTag color="blue">{course.name}</CourseTag>
                      <div>
                        <Text strong>Время: </Text>
                        <Text>{course.time}</Text>
                      </div>
                      <div>
                        <Text strong>Посещено уроков: </Text>
                        <Text>
                          {course.attended} из {selectedStudent.lessonsCount}
                        </Text>
                      </div>
                    </div>
                  ))}
                </div>
              </StudentInfoCard>
            )}
          </StyledContent>
        </Layout>
      </Layout>
    </StyledLayout>
  );
};

export default TeacherJournalPage;
