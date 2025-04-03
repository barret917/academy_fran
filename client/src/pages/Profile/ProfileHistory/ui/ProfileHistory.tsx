import { Tag } from 'antd';
import { Container, ResponsiveTable, Title } from './ProfileHistory.styled';
import { useEffect, useState } from 'react';
import { getAllEnrollmentById } from '@/shared/api/endpoints';
import { useUserStore } from '@/entities/User/model';
import axios from 'axios';

interface Enrollment {
  id: number;
  classType: 'Групповые занятия' | 'Индивидуальное';
  lessonsCount: number;
  completedLessons?: number;
  startDate: string;
  status: 'accepted' | 'pending';
  totalPrice: number;
  discipline?: {
    name: string;
  };
}

const getStatusText = (status: string) => {
  switch (status) {
    case 'accepted':
      return 'Принят';
    default:
      return 'Ожидает';
  }
};


const columns: any = [
  {
    title: 'Курс',
    dataIndex: 'courseName',
    key: 'courseName',
  },
  {
    title: 'Тип',
    dataIndex: 'classType',
    key: 'classType',
  },
  {
    title: 'Занятий',
    dataIndex: 'lessonsCount',
    key: 'lessonsCount',
  },
  {
    title: 'Пройдено',
    dataIndex: 'completedLessons',
    key: 'completedLessons',
  },
  {
    title: 'Дата начала',
    dataIndex: 'startDate',
    key: 'startDate',
  },
  {
    title: 'Статус',
    dataIndex: 'status',
    key: 'status',
    render: (status: string) => {
      let color = 'gray';
      switch (status) {
        case 'accepted':
          color = 'green';
          break;
       
      }
      return <Tag color={color}>{getStatusText(status)}</Tag>;
    },
  },
  {
    title: 'Сумма',
    dataIndex: 'amount',
    key: 'amount',
  },
];

const ProfileHistory = () => {
  const user = useUserStore((state) => state.user);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      if (!user.id) return;
      try {
        const response = await getAllEnrollmentById(user.id);
        // const responsetwo = await axios.get(
        //   'http://localhost:3001/api/enrollments',
        // );
        // console.log(responsetwo.data , 'responsetwo');
        setEnrollments(response);
        console.log(response);
      } catch (error) {
        console.error('Ошибка при получении данных:', error);
      }
    };

    fetchData();
  }, [user.id]);

  const dataSource = enrollments.map((enroll) => ({
    keyuser: enroll.id,
    courseName: enroll.discipline?.name,
    classType: enroll.classType === 'Групповые занятия' ? 'Групповое' : 'Индивидуальное',
    lessonsCount: enroll.lessonsCount,
    completedLessons: enroll.completedLessons || 0,
    startDate: new Date(enroll.startDate).toLocaleDateString(),
    status: enroll.status,
    amount: `${enroll.totalPrice||'0'} ₽`,
  }));

  return (
    <Container>
      <Title>История заказов</Title>
      <ResponsiveTable
        dataSource={dataSource as any} 
        columns={columns}
        rowKey="keyuser"
        pagination={false}
        scroll={{ x: true }}
        onRow={() => ({
          onClick: () => {},
        })}
      />
    </Container>
  );
};

export default ProfileHistory;
