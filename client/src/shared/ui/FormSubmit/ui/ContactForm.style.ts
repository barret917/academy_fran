import { Form, Input, Button, Typography } from 'antd';
import styled from 'styled-components';

export const StyledForm = styled(Form)`
  width: 100%;
  max-width: 600px;
  background: #fff;
  border-radius: 8px;
  position: relative;
  display:flex;
  flex-direction:column;
  @media (max-width: 768px) {
    padding: 12px;
  }

  .ant-input {
    border: 4px solid #a69249;
    border-radius: 30px;
    background-color: #d9d9d9;
    position: relative;
    overflow: hidden;
  }
`;


export const GradientInput = styled.div`
  position: relative;
  border-radius: 32px;
  background: linear-gradient(to bottom, #a69249, #5b4b32);
  padding: 4px;

  .ant-input {
    width: 100%;
    border: none !important;
    background: #d9d9d9;
  }
`;

export const StyledTitle = styled(Typography.Title)`
  text-align: center !important;
  margin-bottom: 8px !important;
  background: linear-gradient(to bottom, #a69249, #5b4b32) !important;
  background-clip: text !important;
  color: transparent !important;

  font-size: 32px;
  font-weight: 700;
  line-height: 44px;

  @media (max-width: 768px) {
    font-size: 24px;
    line-height: 32px;
  }
`;

export const StyledSubtitle = styled(Typography.Text)`
  text-align: center;
  margin-bottom: 24px;
  color: #666;
  font-size: 18px;
  line-height: 28px;

  @media (max-width: 768px) {
    font-size: 14px;
    line-height: 22px;
  }
`;

export const StyledInput = styled(Input)`
  border-radius: 4px;
  padding: 8px 12px;
  /* .ant-input {
    border: 8px solid #a69249 !important;
  } */




  &:focus {
    border-color:rgb(36, 67, 95);
    box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
  }
`;

export const StyledTextArea = styled(Input.TextArea)`
  border-radius: 4px;
  resize: vertical;
`;

export const SubmitButton = styled(Button)`
  border-radius: 50px;
  padding: 16px 32px;
  font-size: 16px;
  font-weight: 700;
  
  @media (max-width: 768px) {
    padding: 20px 24px;
    font-size: 14px;

  }

  &.ant-btn-primary {
    background: linear-gradient(to bottom, #a69249, #5b4b32);
    border: none;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    }
  }
`;


export const CheckboxImage = styled.img`
  width: 160px;
  height: auto;
`;

export const WrapperSuccess = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
`;

export const WrapperForm = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  width: 100%;
  @media (max-width: 768px) {
    padding: 12px;
  }
`;