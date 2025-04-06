import styled from "styled-components";
import { FONT_WEIGHTS } from "@/shared/constants/fonts";
import { FONT_SIZE_TITLE, FONT_LINE_TITLE } from "@/shared/constants/fonts";
import { COLORS } from "@/shared/constants/colors";
import { Form, Input } from "antd";
import {MEDIA}from "@shared/constants/media"
import { forwardRef } from "react";
import type { InputRef } from 'antd/es/input';
import type { InputProps } from 'antd/es/input';


export const TitleForm = styled.h3`
  font-weight: ${FONT_WEIGHTS.bold};
  font-size: ${FONT_SIZE_TITLE.xxxl};
  line-height: ${FONT_LINE_TITLE.huge};
  color: ${COLORS.black};
  text-align:center;

  ${MEDIA.main}{
    font-size:32px;
    line-height:44px;
  }
  ${MEDIA.phone}{
    font-size:20px;
  }
  ${MEDIA.phone_small}{
    font-size:18px;
  }
`;
export const MethodContainer = styled.div`
  display: flex;
  gap: 50px;
  align-items: center;
  justify-content: center;
  font-family: "Poppins";
  padding: 20px 0px 25px 0px;

  ${MEDIA.tablet}{
    padding:20px 0px 0px 0px
  }
`;

export const LoginMethod = styled.button<{ $active: boolean }>`
  background: transparent;
  border: none;
  font-size: 24px;
  border-bottom: ${({ $active }) =>
    $active ? `3px solid ${COLORS.yellowDark}` : "none"};
  cursor: pointer;
  opacity: ${({ $active }) => ($active ? "none" : "0.6")};
`;

export const FormAnt = styled(Form)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;
export const FormItemAnt = styled(Form.Item)`
  width: 90%;
`;


export const InputAnt = forwardRef<InputRef, InputProps>((props, ref) => {
  return (
    <Input
      {...props}
      ref={ref}
      style={{
        borderRadius: '60px',
        background: '#ffffff',
        color: '#595959',
        height: 44,
        ...(props.style || {}), 
      }}
    />
  );
});

export const InputPassword = styled(Input.Password)`
  border-radius: 60px;
  background: #ffffff;
  color: #595959;
  height: 44px;
`;
