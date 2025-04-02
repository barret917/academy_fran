import { ItemMerit } from "./ItemMerits";
import {
  Container,
  FirstName,
  LastName,
  WrapperItems,
  NameBox,
} from "./ListMerits.styled";
import { useWindowSize } from "react-use";

export const ListMerits: React.FC<any> = ({ teacher }: any) => {
  const { width } = useWindowSize();

  return (
    <Container>
      <NameBox>
        <FirstName>{teacher.name}</FirstName>
      </NameBox>
      <WrapperItems>
        {teacher.achievements.map((el: any, ind: any): any => (
          <ItemMerit key={ind}>{el}</ItemMerit>
        ))}
      </WrapperItems>
    </Container>
  );
};
