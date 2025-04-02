import React from 'react';
import { Modal, Form, Input, Button } from 'antd';

const StudentEdit = ({ student, visible, onCancel, onUpdate }: any) => {
  const [form] = Form.useForm();

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      onUpdate({ ...student, ...values });
      form.resetFields();
      onCancel();
    });
  };

  return (
    <Modal
      title="Редактировать ученика"
      open={visible}
      onCancel={onCancel}
      footer={null}>
      <Form form={form} initialValues={student} onFinish={handleSubmit}>
        <Form.Item name="lastName" label="Фамилия" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="firstName" label="Имя" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email"
          rules={[{ required: true, type: 'email' }]}>
          <Input />
        </Form.Item>

        <Form.Item name="phone" label="Телефон" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="courses" label="Дисциплины">
          <Input />
        </Form.Item>

        <Button type="primary" htmlType="submit">
          Обновить
        </Button>
      </Form>
    </Modal>
  );
};

export default StudentEdit;
