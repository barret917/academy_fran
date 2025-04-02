import { useState, useEffect } from 'react';
import { Table, Button, Popconfirm, message } from 'antd';
import StudentEdit from './StudentEdit';
import StudentDetails from './StudentDetails';
import {
  getAllStudents,
  deleteStudent,
} from '@/shared/api/endpoints/studentsEndpoints';

interface Student {
  id: number;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
}

const StudentList = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isViewModalVisible, setIsViewModalVisible] = useState(false);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const data = await getAllStudents();
        setStudents(data || []);
      } catch (error) {
        console.error('Ошибка загрузки студентов:', error);
        message.error('Не удалось загрузить студентов');
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const columns = [
    {
      title: 'Фамилия',
      dataIndex: 'lastName',
      key: 'lastName',
    },
    {
      title: 'Имя',
      dataIndex: 'firstName',
      key: 'firstName',
    },
    {
      title: 'Телефон',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Действия',
      key: 'actions',
      render: (_: any, record: Student) => (
        <>
          <Button type="link" onClick={() => handleView(record)}>
            Просмотр
          </Button>
          <Button type="link" onClick={() => handleEdit(record)}>
            Редактировать
          </Button>
          <Popconfirm
            title="Удалить студента?"
            onConfirm={() => handleDelete(record.id)}>
            <Button type="link" danger>
              Удалить
            </Button>
          </Popconfirm>
        </>
      ),
    },
  ];

  const handleEdit = (student: Student) => {
    setSelectedStudent(student);
    setIsEditModalVisible(true);
    setIsViewModalVisible(false);
  };

  const handleView = (student: Student) => {
    setSelectedStudent(student);
    setIsViewModalVisible(true);
    setIsEditModalVisible(false);
  };

  const handleDelete = async (id: number) => {
    try {
      const res = await deleteStudent(id);
      if (res?.status === 200 || res?.success) {
        setStudents((prev) => prev.filter((s) => s.id !== id));
        message.success('Студент удалён');
      } else {
        message.error('Не удалось удалить студента');
      }
    } catch (error) {
      message.error('Ошибка при удалении студента');
      console.error('Delete error:', error);
    }
  };

  const handleUpdateStudent = (updatedStudent: Student) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === updatedStudent.id ? updatedStudent : s)),
    );
    setSelectedStudent(null);
    setIsEditModalVisible(false);
    message.success('Данные студента обновлены');
  };

  return (
    <div>
      <Table
        loading={loading}
        dataSource={students.map((item) => ({ ...item, key: item.id }))}
        columns={columns}
        pagination={{ pageSize: 8 }}
      />

      {selectedStudent && (
        <StudentEdit
          visible={isEditModalVisible}
          student={selectedStudent}
          onCancel={() => {
            setSelectedStudent(null);
            setIsEditModalVisible(false);
          }}
          onUpdate={handleUpdateStudent}
        />
      )}

      {selectedStudent && (
        <StudentDetails
          visible={isViewModalVisible}
          student={selectedStudent}
          onClose={() => {
            setSelectedStudent(null);
            setIsViewModalVisible(false);
          }}
        />
      )}
    </div>
  );
};

export default StudentList;
