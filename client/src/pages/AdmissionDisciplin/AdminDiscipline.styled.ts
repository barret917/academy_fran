import { MEDIA } from "@/shared/constants/media";
import { Button } from "antd";
import styled from "styled-components";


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
  background: white;
  padding: 20px;
  border-radius: 10px;
  margin-bottom: 20px;
`;

export const TotalSum = styled.p`
  font-size: 20px;
  font-weight: 700;
  margin-top: 30px;
`;

export const Title = styled.h2`
  text-align: center;
  margin-bottom: 30px;
`;

export const ButtonContainer = styled.div``;

export const PaymantContainer = styled.div`
  display: flex;
  flex-direction: row-reverse;
  align-items: center;
  justify-content: space-between;

  ${MEDIA.tablet} {
    flex-direction: column;
  }
`;
