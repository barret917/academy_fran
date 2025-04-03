import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllDisciplines } from '@/shared/api/endpoints';
import { Container, getSpan, GridContainer, GridItem, GridItemContainer,Text, ItemImage, TitleDiscipline as Title } from './Discipline.styled';

interface DisciplineItem {
  id: number;
  name: string;
  mainImage: string;
}

export const DisciplinesGrid = () => {
  const [disciplines, setDisciplines] = useState<DisciplineItem[]>([]);
console.log(disciplines)
  useEffect(() => {
    const fetchData = async () => {
      const data = await getAllDisciplines();
      setDisciplines(data);
    };
    fetchData();
  }, []);

  return (
    <Container id="disciplinesGrid">
      <Title>Наши дисциплины</Title>
      <GridContainer>
        {disciplines?.map((item, index) => (
          <GridItem key={item.id} $span={getSpan(index)}>
            <Link to={`/courses/${item.id}`}>
              <GridItemContainer>
                <ItemImage src={item.mainImage} alt={item.name} />
                <Text>{item.name}</Text>
              </GridItemContainer>
            </Link>
          </GridItem>
        ))}
      </GridContainer>
    </Container>
  );
};
