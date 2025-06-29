import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllDisciplines } from "@/shared/api/endpoints";
import {
  Container,
  getSpan,
  GridContainer,
  GridItem,
  GridItemContainer,
  Text,
  ItemImage,
  TitleDiscipline as Title,
} from "./Discipline.styled";

interface DisciplineItem {
  id: number;
  name: string;
  mainImage: string;
}

export const DisciplinesGrid = () => {
  const [disciplines, setDisciplines] = useState<DisciplineItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getAllDisciplines();
  
        if (Array.isArray(data)) {
          setDisciplines(data);
        } else {
          setError("Получены некорректные данные с сервера");
          setDisciplines([]);
        }
      } catch (error) {
        console.error("Error fetching disciplines:", error);
        setError("Ошибка при загрузке дисциплин");
        setDisciplines([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <Container id="disciplinesGrid">
        <Title>Наши дисциплины</Title>
        <div>Загрузка...</div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container id="disciplinesGrid">
        <Title>Наши дисциплины</Title>
        <div>Ошибка: {error}</div>
      </Container>
    );
  }

  return (
    <Container id="disciplinesGrid">
      <Title>Наши дисциплины</Title>
      <GridContainer>
        {disciplines.map((item, index) => (
          <GridItem key={item.id} $span={getSpan(index)}>
            <Link to={`/courses/${item.id}`}>
              <GridItemContainer>
                <ItemImage
                  src={`${import.meta.env.VITE_API_URL}${item.mainImage}`}
                  alt={item.name}
                />
                <Text>{item.name}</Text>
              </GridItemContainer>
            </Link>
          </GridItem>
        ))}
      </GridContainer>
    </Container>
  );
};
