import React from "react";
import { Modal, Descriptions } from "antd";
import styled from "styled-components";

const StyledModal = styled(Modal)`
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

const StudentDetails = ({ visible, student, onClose }: any) => {
  console.log(student)
  return (
    <Modal
      title="Детали студента"
      open={visible}
      onCancel={onClose}
      footer={null}
      width={600}
    >
      <Descriptions bordered column={1}>
        <Descriptions.Item label="Имя">{`${student.lastName} ${student.firstName}`}</Descriptions.Item>
        <Descriptions.Item label="Дисциплина">
          {student.courses}
        </Descriptions.Item>
        <Descriptions.Item label="Учителя">{student.teacher}</Descriptions.Item>
        <Descriptions.Item label="Телефон">{student.phone}</Descriptions.Item>
        <Descriptions.Item label="Почта">{student.email}</Descriptions.Item>
      </Descriptions>
    </Modal>
  );
};

export default StudentDetails;
