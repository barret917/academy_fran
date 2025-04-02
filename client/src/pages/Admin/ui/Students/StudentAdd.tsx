import React from "react";
import { Modal, Form, Input, Button } from "antd";

const StudentAdd = ({ visible, onCancel, onAdd }: any) => {
  const [form] = Form.useForm();

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      onAdd({ ...values, id: Date.now() });
      form.resetFields();
      onCancel();
    });
  };

  return (
    <Modal
      title="Добавить преподавателя"
      open={visible}
      onCancel={onCancel}
      footer={null}
    >
      <Form form={form} onFinish={handleSubmit}>
        <Form.Item name="name" label="Имя" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Button type="primary" htmlType="submit">
          Добавить
        </Button>
      </Form>
    </Modal>
  );
};

export default StudentAdd;
