import { COLORS } from "@/shared/constants/colors";
import { MEDIA } from "@/shared/constants/media";
import styled from "styled-components";
import { Button as AntButton } from "antd";
import { Input as AntInput } from "antd";

export const RebasePassword = styled.div`
  display: grid;
  grid-template-columns: 48% 48%;
  justify-items: center;
  align-items: center;
  justify-content: space-around;
  background-color: #d9d9d9;
  width: 80%;
  margin-left: auto;
  margin-right: auto;
  border-radius: 30px;
  padding: 100px;
  margin-top: 50px;
  margin-bottom: 50px;

  ${MEDIA.main} {
    display: flex;
    flex-direction: column;
    gap: 30px;
    padding: 30px;
  }
`;

export const TitlePassword = styled.h2`
  margin-right: auto;
`;

export const Button = styled(AntButton)`
  background: ${COLORS.gradient};
  border: none;
  color: white;
  font-weight: 700;
`;

export const Input = styled(AntInput)`
  height: 50px;
  width: 100%;
  border: none;
  border-radius: 20px;
  padding-left: 20px;
  padding-right: 10px;
`;
