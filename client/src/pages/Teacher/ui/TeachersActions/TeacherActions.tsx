import { ListCard, WrapperWidth, Item } from "./TeacherActions.styled";

export const TeacherActions: React.FC<any> = ({ teacher }) => {
  console.log(teacher);
  return (
    <WrapperWidth>
      <ListCard>
        {teacher?.map((item: any) => (
          <Item key={item}>{item}</Item>
        ))}
      </ListCard>
    </WrapperWidth>
  );
};
