import styled from "styled-components";
import { FONT_WEIGHTS } from "@/shared/constants/fonts";
import { FONT_SIZE_TITLE, FONT_LINE_TITLE } from "@/shared/constants/fonts";
import { COLORS } from "@/shared/constants/colors";
import { Button } from "antd";
import { MEDIA } from "@/shared/constants/media";

export const LoginContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height:100%;
`;

export const ButtonAnt = styled(Button)`
  background: ${COLORS.gradient};
  padding: 24px 60px;
  color: #ffffff;
  border-radius: 50px;
  font-weight: ${FONT_WEIGHTS.bold};
  font-size:18px;

  ${MEDIA.main}{
    font-size:16px;
  }

  @media (max-width: 768px) {
    padding: 16px 40px;
    font-size: ${FONT_SIZE_TITLE.sm};
  }
`;

export const BtnBox = styled.div`
  display: flex;
  gap: 45px;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 10px;
    align-items: center;
  }
`;

export const NotAccount = styled.div`
  font-size: 20px;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

export const BtnSignUp = styled.button`
  background: ${COLORS.gradient};
  background-clip: text;
  color: transparent;
  border: none;
  font-size: 20px;
  cursor: pointer;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

export const ErrorLoginText = styled.div`
  color: #ff0000;
  font-size: 20px;
  font-weight: 700;

  @media (max-width: 768px) {
    font-size: 16px;
    text-align: center;
  }
`;

export const BtnForgotPassword = styled.button`
  background: ${COLORS.gradient};
  background-clip: text;
  color: transparent;
  font-size: 20px;
  font-weight: 700;
  border: none;
  border-bottom: 3px solid ${COLORS.yellowDark};
  cursor: pointer;

  @media (max-width: 768px) {
    font-size: 16px;
    border-bottom-width: 2px;
  }
`;
