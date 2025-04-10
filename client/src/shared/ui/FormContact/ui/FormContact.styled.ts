import { Input, Button, Form } from "antd";
import styled from "styled-components";
import { MEDIA } from "@/shared/constants/media";
import backImage from "@assets/quesion.png";

export const FormWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  min-width: 80%;
  margin: auto;
  overflow: hidden;
  margin-bottom: 30px;
  height: 500px;
  ${MEDIA.main} {
    height: 450px;
    width: 80%;
  }
`;

export const FormContent = styled(Form)`
  flex: 1;
  padding: 30px;

  ${MEDIA.phone_small} {
    padding: 13px;
  }
`;

export const Title = styled.h2`
  font-size: 24px;
  font-weight: bold;
  padding-top: 30px;
  text-align: center;
  ${MEDIA.phone_small} {
    font-size: 18px;
  }
`;

export const Subtitle = styled.p`
  font-size: 16px;
  color: #555;
  margin-bottom: 10px;
`;

export const StyledInput = styled(Input)`
  width: 100%;
  margin-bottom: 16px;
  padding: 10px;
  border-radius: 20px;
`;

export const StyledButton = styled(Button)`
  width: 100%;
  border-radius: 20px;
  background: linear-gradient(to right, #8a7a5d, #b59f7a);
  color: white;
  font-weight: bold;
  height: 50px;
  &:hover {
    background: linear-gradient(to right, #b59f7a, #8a7a5d);
  }
`;

export const ImageWrapper = styled.div`
  flex: 1;
  background: url(${backImage}) no-repeat center/cover;

  height: 100%;
  ${MEDIA.main} {
    display: none;
  }
`;
