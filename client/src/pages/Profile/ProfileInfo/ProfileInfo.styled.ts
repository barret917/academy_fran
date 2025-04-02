import { COLORS } from "@/shared/constants/colors";
import { MEDIA } from "@/shared/constants/media";
import { Form } from "antd";
import { Input as AntInput } from 'antd'
import {Button as AntButton}from 'antd'
import styled from "styled-components";

export const ProfileInfoContainer = styled.div`
  width: 100%;
`;
export const ProfileTitle = styled.h1`
  text-transform: uppercase;
  text-align: center;
  margin-top: 20px;

  ${MEDIA.phone}{
    font-size:28px;
  }

  ${MEDIA.phone_small}{
    font-size:20px;
  }
`;
export const ProfileInfoProfileContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 30px;
  gap: 20px;
`;
export const ProfileInfoProfileImage = styled.img`
  background-color: #d9d9d9;
  width: 100px;
  padding: 20px;
  border-radius: 50%;
`;
export const ProfileInfoProfileTextContaienr = styled.div``;
export const ProfileName = styled.p``;
export const ProfileMail = styled.p``;

export const AboutUsContainer = styled.div`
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
export const AboutTitle = styled.h2``;
export const AboutDescription = styled.p``;
export const InputContainer = styled(Form)`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 80%;
  ${MEDIA.main} {
    width: 100%;
  }
`;
export const Input = styled(AntInput)`
  height: 50px;
  width: 100%;
  border: none;
  border-radius: 20px;
  padding-left: 20px;
  padding-right: 10px;
`;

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
background:${COLORS.gradient};
border:none;
/* background-clip:text; */
color:white;
font-weight:700;

`;