import { Desc, Text } from "./Description.styled";
import { Card } from "antd";

export const Description: React.FC<any> = ({ teacher }: any) => {
  return (
    <Desc>
      <Text>{teacher.description}</Text>
    </Desc>
  );
};
