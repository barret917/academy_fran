import React, { useState } from "react";
import { Layout, Menu } from "antd";
import { TeacherList } from './ui/Teachers/index';
import Disciplines from "./ui/Disciplines/DisciplineList";
import Students from "./ui/Students/StudentList";
import QuestionList from "./ui/Question/QuestionList";
import EnrollmentList from "./ui/Enrollment/EnrollmentList";
import ProfileExitComponents from "@/shared/ui/ProfileExit/ProfileExit";
import styled from "styled-components";

const { Header, Content, Sider } = Layout;

const ExitContainer = styled.div`
  margin-top: 10px;
  margin-left: 23px;
`;

const AdminPanel = () => {
  const [currentTab, setCurrentTab] = useState("teachers");

  const handleMenuClick = (e: any) => {
    setCurrentTab(e.key);
  };

  const menuItems = [
    { key: "teachers", label: "Преподаватели" },
    { key: "disciplines", label: "Дисциплины" },
    { key: "students", label: "Ученики" },
    { key: "question", label: "Вопросы" },
    { key: "enrollment", label: "Заявки" },
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider style={{ background: "white", margin: "20px", padding: "10px" }}>
        <Menu
          mode="inline"
          defaultSelectedKeys={["teachers"]}
          onClick={handleMenuClick}
          style={{ background: "white" }}
          items={menuItems}
        />
        <ExitContainer>
          <ProfileExitComponents />
        </ExitContainer>
      </Sider>
      <Layout style={{ margin: "20px", marginLeft: "10px" }}>
        <Header
          style={{
            background: "#fff",
            padding: 0,
            marginLeft: "15px",
            marginRight: "15px",
          }}
        >
          <h1 style={{ marginLeft: "20px" }}>
            {
              {
                teachers: "Преподаватели",
                disciplines: "Дисциплины",
                students: "Студенты",
                question: "Вопросы",
                enrollment: "Заявки",
              }[currentTab]
            }
          </h1>
        </Header>
        <Content style={{ margin: "24px 16px 0" }}>
          <div style={{ padding: 24, background: "#fff", minHeight: 360 }}>
            {currentTab === "teachers" && <TeacherList />}
            {currentTab === "disciplines" && <Disciplines />}
            {currentTab === "students" && <Students />}
            {currentTab === "question" && <QuestionList />}
            {currentTab === "enrollment" && <EnrollmentList />}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default AdminPanel;
