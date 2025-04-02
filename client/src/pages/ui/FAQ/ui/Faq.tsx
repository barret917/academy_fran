
import { Collapse } from "antd";
import { PlusOutlined } from "@ant-design/icons";

import { StyledCollapse,FAQWrapper,Title } from "./Faq.styled";



const items = [
  {
    key: '1',
    label: 'Сколько длится обучение?',
    children:
      'Обучение длится от 3 до 6 месяцев в зависимости от выбранного курса.',
  },
  {
    key: '2',
    label: 'По окончании курса я получу сертификат?',
    children:
      'Да, после успешного прохождения курса вы получите официальный сертификат.',
  },
  {
    key: '3',
    label: 'Помогаете ли вы с трудоустройством?',
    children:
      'Мы предоставляем рекомендации и помощь в поиске работы после завершения курса.',
  },
  {
    key: '4',
    label: 'Заключаем ли мы договор?',
    children: 'Да, перед началом курса мы заключаем официальный договор.',
  },
];



export const FAQ = () => {
  return (
    <FAQWrapper id="faq">
      <Title>ЧАСТО ЗАДАВАЕМЫЕ ВОПРОСЫ</Title>
      <StyledCollapse
        items={items}
        accordion
        expandIcon={({ $isActive }:any) => (
          <PlusOutlined rotate={$isActive ? 45 : 0} />
        )}
      />
    </FAQWrapper>
  );
};

export default FAQ;
