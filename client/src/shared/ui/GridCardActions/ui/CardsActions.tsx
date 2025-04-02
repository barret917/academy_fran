import { ListCard, WrapperWidth, Item } from "./CardsActions.styled";

export const CardsActions: React.FC<any> = ({ item }) => {
  return (
    <WrapperWidth>
      <ListCard>
        {item?.benefits?.map((item: any) => (
          <Item key={item}>{item}</Item>
        ))}
      </ListCard>
    </WrapperWidth>
  );
};
