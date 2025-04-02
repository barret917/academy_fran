import { Tag, Breakpoint } from "antd";
import { Container, ResponsiveTable, Title } from "./ProfileHistory.styled";
import { useEffect, useState } from "react";
import axios from "axios";
import { useUserStore } from "@/entities/User/model";

const dataSource = [
  {
    key: "1",
    orderId: "ORD123456",
    date: "2023-10-01",
    status: "Доставлен",
    amount: "5000 руб.",
  },
  {
    key: "2",
    orderId: "ORD123457",
    date: "2023-10-05",
    status: "В обработке",
    amount: "3000 руб.",
  },
  {
    key: "3",
    orderId: "ORD123458",
    date: "2023-10-10",
    status: "Отменен",
    amount: "2000 руб.",
  },
];

const columns = [
  {
    title: "Номер заказа",
    dataIndex: "orderId",
    key: "orderId",
    responsive: ["md" as Breakpoint],
  },
  {
    title: "Дата",
    dataIndex: "date",
    key: "date",
    responsive: ["md" as Breakpoint],
  },
  {
    title: "Статус",
    dataIndex: "status",
    key: "status",
    render: (status: any) => {
      let color = "";
      switch (status) {
        case "Доставлен":
          color = "green";
          break;
        case "В обработке":
          color = "blue";
          break;
        case "Отменен":
          color = "red";
          break;
        default:
          color = "gray";
      }
      return <Tag color={color}>{status}</Tag>;
    },
  },
  {
    title: "Сумма",
    dataIndex: "amount",
    key: "amount",
    responsive: ["md" as Breakpoint],
  },
];

const ProfileHistory = () => {
  return (
    <Container>
      <Title>История заказов</Title>
      <ResponsiveTable
        dataSource={dataSource}
        columns={columns}
        pagination={false}
        scroll={{ x: true }}
        onRow={(record) => ({
          onClick: () => {}, // Пустой обработчик для типизации
          // Добавляем data-label для каждой ячейки
          "data-label": (column: any) => {
            switch (column.key) {
              case "orderId":
                return "Номер заказа";
              case "date":
                return "Дата";
              case "status":
                return "Статус";
              case "amount":
                return "Сумма";
              default:
                return "";
            }
          },
        })}
      />
    </Container>
  );
};

export default ProfileHistory;
