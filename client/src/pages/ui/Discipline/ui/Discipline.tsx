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

const BACKEND_LINK = import.meta.env.VITE_API_URL;

export const DisciplinesGrid = () => {
  const [disciplines, setDisciplines] = useState<DisciplineItem[]>([]);
  console.log(disciplines);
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
                <ItemImage
                  src={`${BACKEND_LINK}${item.mainImage}`}
                  alt={item.name}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src =
                      "https://via.placeholder.com/300x200?text=No+Image";
                  }}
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
