import React, { useEffect, useState } from 'react';
import { Table, Button, Popconfirm, message } from 'antd';
import { AddTeacher } from './AddTeacher';
import { EditTeacher } from './EditTeacher';
import { TeacherDetails } from './TeacherDetails';
import {
  deleteTeacher,
  getAllDisciplines,
  getAllTeachers,
} from '@/shared/api/endpoints';

export const TeacherList = () => {
  const [teachers, setTeachers] = useState<any>([]);
  const [discipline, setDiscipline] = useState<any>([]);
  const [isAddModalVisible, setIsAddModalVisible] = useState<any>(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState<any>(false);
  const [isViewModalVisible, setIsViewModalVisible] = useState<any>(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  useEffect(() => {
    const fetchTeacher = async () => {
      try {
        const response = await getAllTeachers();
        setTeachers(response);
      } catch (error) {
        console.error('Ошибка при получении учителя:', error);
        message.error('Не удалось получить учителя');
      }
    };
    fetchTeacher();

    const fetchDisciplines = async () => {
      try {
        const response = await getAllDisciplines();
        setDiscipline(response);
      } catch (error) {
        console.error('Ошибка при получении дисциплины:', error);
        message.error('Не удалось получить дисциплины');
      }
    };
    fetchDisciplines();
  }, [setDiscipline, setTeachers]);

  const handleAdd = (teacher: any) => {
    setTeachers([...teachers, { ...teacher, id: Date.now() }]);
    setIsAddModalVisible(false);
  };

  const handleEdit = (teacher: any) => {
    setSelectedTeacher(teacher);
    setIsEditModalVisible(true);
  };

  const handleUpdate = (updatedTeacher: any) => {
    setTeachers(
      teachers.map((t: any) =>
        t.id === updatedTeacher.id ? updatedTeacher : t,
      ),
    );
    setIsEditModalVisible(false);
    setSelectedTeacher(null);
  };

  const handleDelete = async (id: any) => {
    try {
      const response = await deleteTeacher(id);
      if (response.succes) {
        message.success("Учитель успешно удален :)")
      } else {
        message.error("К сожалению,учителя не удалось удалить :(")
      }
      setTeachers((prevTeachers: any) =>
        prevTeachers
          ? prevTeachers.filter((teacher: any) => teacher.id !== id)
          : [],
      );
    } catch (error) {
      console.log('Ошибка при удалении учителя', error);
    }
  };

  const handleView = (teacher: any) => {
    setSelectedTeacher(teacher);
    setIsViewModalVisible(true);
  };

  const columns = [
    {
      title: 'Имя',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Дисциплина',
      key: 'discipline',
      render: (text: any, record: any) => {
        const foundDiscipline = discipline.find(
          (d: any) => d.id === record.disciplineId,
        );
        return foundDiscipline?.name || 'Дисциплина не указана';
      },
    },
    {
      title: 'Телефон',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: 'Действия',
      key: 'actions',
      render: (text: any, record: any) => (
        <span>
          <Button type="link" onClick={() => handleEdit(record)}>
            Редактировать
          </Button>
          <Popconfirm
            title="Удалить преподавателя?"
            onConfirm={() => handleDelete(record.id)}>
            <Button type="link">Удалить</Button>
          </Popconfirm>
          <Button type="link" onClick={() => handleView(record)}>
            Просмотр
          </Button>
        </span>
      ),
    },
  ];

  return (
    <div>
      <Button
        style={{ marginBottom: '20px' }}
        type="primary"
        onClick={() => setIsAddModalVisible(true)}>
        Добавить преподавателя
      </Button>

      <Table dataSource={teachers.map((it: { id: any; })=>({...it,key:it.id}))} columns={columns} />

      <AddTeacher
        visible={isAddModalVisible}
        onCancel={() => setIsAddModalVisible(false)}
        onAdd={handleAdd}
      />

      {selectedTeacher && (
        <EditTeacher
          teacher={selectedTeacher}
          visible={isEditModalVisible}
          onCancel={() => {
            setIsEditModalVisible(false);
            setSelectedTeacher(null);
          }}
          onUpdate={handleUpdate}
        />
      )}


      {selectedTeacher && (
        <TeacherDetails
          teacher={selectedTeacher}
          visible={isViewModalVisible}
          onClose={() => {
            setIsViewModalVisible(false);
            setSelectedTeacher(null);
          }}
          disciplines={discipline}
        />
      )}
    </div>
  );
};
