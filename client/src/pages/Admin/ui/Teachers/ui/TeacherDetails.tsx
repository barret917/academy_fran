import { Modal, Descriptions } from "antd";
import styled from "styled-components";

export const StyledModal = styled(Modal)`
  .ant-modal-content {
    border-radius: 8px;
  }

  .ant-modal-body {
    padding: 24px;
  }
`;

const StyledDescriptions = styled(Descriptions)`
  .ant-descriptions-item-label {
    font-weight: 500;
    color: #595959;
  }

  .ant-descriptions-item-content {
    color: #262626;
  }
`;
const BACKEND_LINK = import.meta.env.VITE_API_IMAGE_URL;

export const TeacherDetails = ({
  teacher,
  visible,
  onClose,
  disciplines,
}: any) => {
  const disciplineTitle =
    disciplines.find((d: any) => d.id === teacher.disciplineId)?.title ||
    "Нет данных";
  return (
    <StyledModal
      title="Детали преподавателя"
      visible={visible}
      onCancel={onClose}
      footer={null}
      width={600}
    >
      <img
        style={{
          marginLeft: "auto",
          marginRight: "auto",
          display: "flex",
          marginBottom: "20px",
          borderRadius: "50%",
          width: "200px",
          height: "200px",
        }}
        src={`https://89.108.70.233:3001${teacher.photo}`}
        alt=""
      />
      <StyledDescriptions bordered column={1}>
        <Descriptions.Item label="Имя">{teacher.name}</Descriptions.Item>
        <Descriptions.Item label="Телефон">{teacher.phone}</Descriptions.Item>
        <Descriptions.Item label="Почта">
          {teacher.email || "Нет данных"}
        </Descriptions.Item>
        <Descriptions.Item label="Дисциплина">
          {disciplineTitle}
        </Descriptions.Item>
        <Descriptions.Item label="Ученики">
          {teacher.students?.join(", ") || "Нет данных"}
        </Descriptions.Item>
        <Descriptions.Item label="Достижения">
          {teacher.achievements.map((item: any, index: number) => (
            <span key={index}>
              {item}
              <br />
            </span>
          ))}
        </Descriptions.Item>
      </StyledDescriptions>
    </StyledModal>
  );
};
