import { useEffect, useState } from 'react';
import { Input, Select, Button, Steps, DatePicker, Modal, message } from 'antd';
import { useUserStore } from '@/entities/User/model';
import { useNavigate } from 'react-router-dom';
import { createEnrollMent, getAllDisciplines } from '@/shared/api/endpoints';
import {
  ButtonContainer,
  Container,
  GlobalContainer,
  PaymantContainer,
  PaymentInfo,
  Section,
  StyledButton,
  Title,
} from './AdminDiscipline.styled';

const { Option } = Select;
const { RangePicker } = DatePicker;

const DisciplineForm = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [numberOfPeople, setNumberOfPeople] = useState(1);
  const [preferredDay, setPreferredDay] = useState<string | null>(null);
  const [preferredTimeRange, setPreferredTimeRange] = useState<string[] | null>(
    null,
  );
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [formData, setFormData] = useState({
    discipline: 'Актерское мастерство',
    type: 'Групповые занятия',
    additionalPeople: [] as any[],
  });
  const [countLesson,setCountLesson]=useState(1)
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [disciplines, setDiscipline] = useState<any>();

  const user = useUserStore((state: any) => state.user);
  const navigate = useNavigate();

  const nextStep = () => {
    if (currentStep === 0) {
      if (!formData.discipline || !formData.type || numberOfPeople < 1) {
        message.error('Пожалуйста, заполните все обязательные поля.');
        return;
      }
    } else if (currentStep === 1) {
      if (!preferredDay || !preferredTimeRange || !startDate) {
        message.error('Пожалуйста, заполните все обязательные поля.');
        return;
      }
    } else if (currentStep === 2) {
      setIsModalVisible(true);
      return;
    }
    setCurrentStep((prev) => prev + 1);
  };

  const prevStep = () => setCurrentStep((prev) => prev - 1);

  const handleNumberOfPeopleChange = (value: number) => {
    setNumberOfPeople(value);
  };

  const handlePreferredDayChange = (value: string) => {
    setPreferredDay(value);
  };

  const handlePreferredTimeRangeChange = (value: any) => {
    if (value) {
      const formattedTimes = value.map((time: any) => time.format('HH:mm'));
      setPreferredTimeRange(formattedTimes);
    } else {
      setPreferredTimeRange(null);
    }
  };

  const handleStartDateChange = (date: any) => {
    setStartDate(date ? date.toDate() : null);
  };

  const handleDisciplineChange = (value: string) => {
    setFormData({ ...formData, discipline: value });
  };

  const handleCountChange = (value: any) => {
    setCountLesson(value)
  };

  const handleTypeChange = (value: string) => {
    setFormData({ ...formData, type: value });
  };

  const submitEnrollment = async () => {
    setIsSubmitting(true);
    try {
      const enrollmentData = {
        classType: formData.type,
        disciplineId: formData.discipline,
        disciplineTitle: formData.discipline,
        lessonsCount: countLesson,
        peopleCount: Array(numberOfPeople).fill(1),
        enrollmentDate: new Date(),
        startTime: preferredTimeRange?.join(' - '),
        startDate: startDate,
        userId: user.id,
        status: 'pending'
      };

      await createEnrollMent(enrollmentData);

      message.success('Запись успешно создана!');
      navigate(`/profile/${user.id}`);
    } catch (error) {
      console.error('Ошибка при создании записи:', error);
      message.error('Произошла ошибка при создании записи.');
    } finally {
      setIsSubmitting(false);
      setIsModalVisible(false);
    }
  };

  const renderAdditionalForms = () => {
    const forms = [];
    for (let i = 1; i < numberOfPeople; i++) {
      forms.push(
        <Section key={i}>
          <h3>ДОПОЛНИТЕЛЬНАЯ ПЕРСОНА {i}</h3>
          <Input placeholder="Имя" defaultValue="Иван" />
          <Input
            placeholder="Фамилия"
            defaultValue="Иванов"
            style={{ marginTop: 10 }}
          />
          <Input
            placeholder="Дата рождения"
            defaultValue="20.02.2004"
            style={{ marginTop: 10 }}
          />
          <Input
            placeholder="Телефон"
            defaultValue="+7 (999) 999-99-99"
            style={{ marginTop: 10 }}
          />
          <Select
            defaultValue="Актерское мастерство"
            style={{ width: '100%', marginTop: 10 }}>
            <Option value="Актерское мастерство">Актерское мастерство</Option>
            <Option value="Режиссура">Режиссура</Option>
          </Select>
        </Section>,
      );
    }
    return forms;
  };

  useEffect(() => {
    try {
      const fetchDisciplines = async () => {
        const response = await getAllDisciplines();
        setDiscipline(response);
      };
      fetchDisciplines();
    } catch (error) {
      console.log('ошибка при получении дисциплин' + error);
    }
  }, [setDiscipline]);

  return (
    <GlobalContainer>
      <Container>
        <Title>ЗАПИСЬ НА ДИСЦИПЛИНУ</Title>
        <Steps style={{ marginBottom: '25px' }} current={currentStep}>
          <Steps.Step title="Выбор дисциплины" />
          <Steps.Step title="Выбор даты и времени" />
          <Steps.Step title="Подтверждение" />
        </Steps>

        {currentStep === 0 && (
          <>
            <Section>
              <label>Дисциплина</label>
              <Select
                style={{ width: '100%' }}
                onChange={handleDisciplineChange}>
                {disciplines?.map((item: any) => (
                  <Option key={item.id} value={item.id}>
                    {item.name}
                  </Option>
                ))}
              </Select>
            </Section>
            <Section>
              <label>Вид занятий</label>
              <Select
                defaultValue={formData.type}
                style={{ width: '100%' }}
                onChange={handleTypeChange}>
                <Option value="Групповые занятия">Групповые занятия</Option>
                <Option value="Индивидуальные">Индивидуальные</Option>
              </Select>
            </Section>
            <Section>
              <label>Количество занятий</label>
              <Select style={{ width: '100%' }} onChange={handleCountChange} defaultValue={1}>
                <Option value={1}>{'Пробное занятие'}</Option>
                <Option value={10}>{10}</Option>
                <Option value={15}>{15}</Option>
                <Option value={20}>{20}</Option>
                <Option value={25}>{25}</Option>
                <Option value={30}>{30}</Option>
              </Select>
            </Section>
            <Section>
              <label>Количество человек</label>
              <Select
                defaultValue={1}
                style={{ width: '100%' }}
                onChange={handleNumberOfPeopleChange}>
                <Option value={1}>1</Option>
                <Option value={2}>2</Option>
                <Option value={3}>3</Option>
                <Option value={4}>4</Option>
                <Option value={5}>5</Option>
              </Select>
            </Section>

            {/*{renderAdditionalForms()}*/}

            <StyledButton onClick={nextStep}>Далее</StyledButton>
          </>
        )}

        {currentStep === 1 && (
          <>
            <h3>Выбор даты и времени</h3>
            <Section>
              <label>Удобный день</label>
              <Select
                style={{ width: '100%' }}
                placeholder="Выберите день"
                onChange={handlePreferredDayChange}>
                <Option value="Понедельник">Понедельник</Option>
                <Option value="Вторник">Вторник</Option>
                <Option value="Среда">Среда</Option>
                <Option value="Четверг">Четверг</Option>
                <Option value="Пятница">Пятница</Option>
                <Option value="Суббота">Суббота</Option>
                <Option value="Воскресенье">Воскресенье</Option>
              </Select>
            </Section>
            <Section>
              <label>Удобное время</label>
              <RangePicker
                style={{ width: '100%' }}
                picker="time"
                format="HH:mm"
                onChange={handlePreferredTimeRangeChange}
              />
            </Section>
            <Section>
              <label>Дата начала занятий</label>
              <DatePicker
                style={{ width: '100%' }}
                onChange={handleStartDateChange}
              />
            </Section>
            <StyledButton onClick={prevStep} style={{ marginRight: 10 }}>
              Назад
            </StyledButton>
            <StyledButton onClick={nextStep}>Далее</StyledButton>
          </>
        )}

        {currentStep === 2 && (
          <>
            <PaymantContainer>
              <PaymentInfo>
                <h3>Информация о записи</h3>
                <p>Дисциплина: {formData.discipline}</p>
                <p>Вид занятий: {formData.type}</p>
                <p>Количество занятий: Абонемент на 20 занятий</p>
                <p>Количество человек: {numberOfPeople} человек</p>
                <p>День недели: {preferredDay}</p>
                <p>Время: {preferredTimeRange?.join(' - ')}</p>
                <p>Дата начала: {startDate?.toLocaleDateString()}</p>
              </PaymentInfo>
            </PaymantContainer>
            <ButtonContainer>
              <StyledButton onClick={prevStep} style={{ marginRight: 10 }}>
                Назад
              </StyledButton>
              <StyledButton onClick={nextStep}>Подтвердить</StyledButton>
            </ButtonContainer>
          </>
        )}

        <Modal
          title="Подтверждение записи"
          open={isModalVisible}
          onOk={submitEnrollment}
          onCancel={() => setIsModalVisible(false)}
          confirmLoading={isSubmitting}>
          <p>Вы уверены, что хотите создать запись с указанными параметрами?</p>
        </Modal>
      </Container>
    </GlobalContainer>
  );
};

export default DisciplineForm;
