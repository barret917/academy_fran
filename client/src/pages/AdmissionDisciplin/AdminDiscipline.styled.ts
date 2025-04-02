import styled from 'styled-components';
import { Button, Radio } from 'antd';

export const GlobalContainer = styled.div`
  display: flex;
  justify-content: center;
  margin: 50px;
`;

export const Container = styled.div`
  width: 80%;
  height: 80%;
  margin: auto;
  padding: 20px;
  border-radius: 10px;
`;

export const Section = styled.div`
  margin-bottom: 20px;
`;

export const TitleDes = styled.h2`
  text-align: center;
  margin-bottom: 20px;
`;

export const StyledButton = styled(Button)`
  background: linear-gradient(135deg, #8b6f34, #bfa55a);
  color: white;
  width: 150px;
  height: 40px;
  font-size: 16px;
  border-radius: 20px;
  &:hover {
    opacity: 0.8;
  }
`;

export const PaymentInfo = styled.div`
  padding: 20px;
  border-radius: 10px;
  margin-bottom: 20px;
`;

export const PaymentMethod = styled.div`
  padding: 20px;
  border-radius: 10px;
`;

export const CardForm = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const RadioComponents = styled(Radio)`
  .ant-radio-inner {
    height: 25px;
    width: 25px;
  }
`;

export const PaySum = styled.p`
  margin-top: 30px;
  font-size: 20px;
  font-weight: bold;
`;

export const ButtonContainer = styled.div`
  display: flex;
  justify-content: space-between;
`;

export const PayContainer = styled.div`
  display: flex;
  flex-direction: row-reverse;
  align-items: center;
  justify-content: space-around;
`;

export const PaySmallContainer = styled.div``;
