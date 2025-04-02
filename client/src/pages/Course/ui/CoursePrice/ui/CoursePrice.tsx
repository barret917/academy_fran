import { useEffect, useState } from 'react';
import {
  Container,
  Description,
  OnePrice,
  Price,
  Title,
} from './CoursePrice.styled';

interface Product {
  id: number;
  description: string;
  price: number;
}

export const CourcePrice = ({ items }: any) => {
  const [prices, setPrices] = useState<Product[]>([]);

  useEffect(() => {
    const data = [
      {
        id: 1,
        description: 'Групповое занятие (до 7 человек)',
        price: items.priceGroup,
      },
      {
        id: 2,
        description: 'Индивидуальное занятие (1 человек)',
        price: items.priceIndividual,
      },
      {
        id: 3,
        description: 'Полный курс',
        price: items.priceCourse,
      },
    ];
    setPrices(data);
  }, [items]);

  return (
    <>
      <Title>Цены</Title>
      <Container>
        {prices.map((item, index) => (
          <OnePrice key={index}>
            <Description>{item.description}</Description>
            <Price>{item.price} руб</Price>
          </OnePrice>
        ))}
      </Container>
    </>
  );
};
