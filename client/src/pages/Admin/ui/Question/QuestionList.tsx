import { useEffect, useState } from 'react';
import { Table, Button, Popconfirm, message } from 'antd';
import { getAllQuestions, deleteQuestion } from '@/shared/api/endpoints';

interface Discipline {
  id: number;
  name: string;
  phone: string;
  created_at: string;
  updated_at: string;
}

const QuestionList = () => {
  const [disciplines, setDisciplines] = useState<Discipline[]>();

  useEffect(() => {
    const intervalId = async () => {
      try {
        const response = await getAllQuestions();
        setDisciplines(response);
      } catch (error) {
        console.log('Ошибка при получении данных', error);
      }
    };
    intervalId();
  }, [setDisciplines]);

  const columns = [
    {
      title: 'Имя',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Номер телефона',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: 'Действия',
      key: 'actions',
      render: (text: any, record: any) => (
        <span>
          <Popconfirm
            title="Удалить дисциплину?"
            onConfirm={() => handleDelete(record.id)}>
            <Button type="link">Удалить</Button>
          </Popconfirm>
        </span>
      ),
    },
  ];

  const handleDelete = async (id: number) => {
    try {
      const res = await deleteQuestion(id);
      if (res) {
        message.success('Вопрос успешно удален :)');
      } else {
        message.error('Ошибка при удалении вопроса :(');
      }
      setDisciplines((prevDisciplines) =>
        prevDisciplines
          ? prevDisciplines.filter((discipline) => discipline.id !== id)
          : [],
      );
    } catch (error) {
      console.log('Ошибка при удалении дисциплины', error);
    }
  };

  return (
    <div>
      <Table dataSource={disciplines} columns={columns} rowKey="id" />
    </div>
  );
};

export default QuestionList;
