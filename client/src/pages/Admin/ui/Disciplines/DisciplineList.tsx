import { useState, useEffect } from 'react';
import { Table, Button, Popconfirm, message } from 'antd';
import AddDiscipline from './AddDiscipline';
import EditDiscipline from './EditDiscipline';
import DisciplineDetails from './DisciplineDetails';
import {
  addDiscipline,
  deleteDiscipline,
  getAllDisciplines,
  updateDiscipline,
} from '@/shared/api/endpoints';


interface Discipline {
  id: number;
  name: string;
  duration: string;
  description: string;
  priceIndividual: number;
  priceGroup: number;
  priceCourse: number;
  mainImage: string;
  images: string[];
  benefits: string[];
}

const DisciplineList = () => {
  const [disciplines, setDisciplines] = useState<Discipline[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDiscipline, setSelectedDiscipline] = useState(null);
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isViewModalVisible, setIsViewModalVisible] = useState(false);

  useEffect(() => {
    const fetchDisciplines = async () => {
      try {
        const data = await getAllDisciplines();
        setDisciplines(data);
      } catch (error) {
        console.error('Ошибка загрузки дисциплин:', error);
        message.error('Не удалось загрузить дисциплины');
      } finally {
        setLoading(false);
      }
    };

    fetchDisciplines();
  }, []);

  const columns = [
    {
      title: 'Дисциплина',
      dataIndex: 'name',
      key: 'discipline',
    },
    {
      title: 'Продолжительность',
      dataIndex: 'duration',
      key: 'duration',
    },
    {
      title: 'Описание',
      key: 'description',
      render: (_: any, record: any) => {
        const shortText =
          record.description.length > 20
            ? record.description.slice(0, 20) + '...'
            : record.description;
        return <span title={record.description}>{shortText}</span>;
      },
    },
    {
      title: 'Цена',
      key: 'prices',
      render: (_: any, record: any) => (
        <>
          <div>Индивидуально: {record.priceIndividual} ₽</div>
          <div>Групповое: {record.priceGroup} ₽</div>
          <div>Курс:{record.priceCourse} ₽</div>
        </>
      ),
    },
    {
      title: 'Действия',
      key: 'actions',
      render: (_: any, record: any) => (
        <span>
          <Button type="link" onClick={() => handleEdit(record)}>
            Редактировать
          </Button>
          <Popconfirm
            title="Удалить дисциплину?"
            onConfirm={() => handleDelete(record.id)}>
            <Button type="link" danger>
              Удалить
            </Button>
          </Popconfirm>
          <Button type="link" onClick={() => handleView(record)}>
            Просмотр
          </Button>
        </span>
      ),
    },
  ];

  const handleAdd = async (disciplineData: any) => {
    try {
      await addDiscipline(disciplineData);
      const updatedList = await getAllDisciplines();
      setDisciplines(updatedList);
      setIsAddModalVisible(false);
      message.success('Дисциплина успешно добавлена');
    } catch (err) {
      console.error('Ошибка при добавлении дисциплины:', err);
      message.error('Ошибка при добавлении дисциплины');
    }
  };

  const handleEdit = (discipline: any) => {
    setSelectedDiscipline(discipline);
    setIsEditModalVisible(true);
    setIsViewModalVisible(false);
  };

  const handleDelete = async (id: number) => {
    try {
      const response = await deleteDiscipline(id);
      if (response.succes === true) {
        message.success("Дисциплина успешно удалена")
      } else {
        message.error("Дисциплину не удалось удалить")
      }
      const updatedList = await getAllDisciplines();
      setDisciplines(updatedList);
    } catch (error) {
      console.error('Ошибка при удалении дисциплины:', error);
    }
  };

  const handleView = (discipline: any) => {
    setSelectedDiscipline(discipline);
    setIsViewModalVisible(true);
    setIsEditModalVisible(false);
  };

  const handleUpdateDiscipline = async (updatedDiscipline: any) => {
    try {
      const response = await updateDiscipline(
        updatedDiscipline.id,
        updatedDiscipline,
      );

      setDisciplines((prev) =>
        prev.map((d) => (d.id === response.id ? response : d)),
      );

      setSelectedDiscipline(null);
      setIsEditModalVisible(false);
      message.success('Дисциплина успешно обновлена!');
    } catch (error) {
      console.error('Ошибка при обновлении дисциплины:', error);
      message.error('Не удалось обновить дисциплину');
    }
  };

  return (
    <div>
      <Button
        style={{ marginBottom: '20px' }}
        type="primary"
        onClick={() => setIsAddModalVisible(true)}>
        Добавить дисциплину
      </Button>

      <Table
        loading={loading}
        dataSource={(disciplines || []).map((item) => ({
          ...item,
          key: item.id,
        }))}
        columns={columns}
      />

      <AddDiscipline
        visible={isAddModalVisible}
        onCancel={() => setIsAddModalVisible(false)}
        onAdd={handleAdd}
      />

      {selectedDiscipline && (
        <EditDiscipline
          visible={isEditModalVisible}
          discipline={selectedDiscipline}
          onCancel={() => {
            setSelectedDiscipline(null);
            setIsEditModalVisible(false);
          }}
          onUpdate={handleUpdateDiscipline}
        />
      )}

      {selectedDiscipline && (
        <DisciplineDetails
          visible={isViewModalVisible}
          discipline={selectedDiscipline}
          onClose={() => {
            setSelectedDiscipline(null);
            setIsViewModalVisible(false);
          }}
        />
      )}
    </div>
  );
};

export default DisciplineList;
