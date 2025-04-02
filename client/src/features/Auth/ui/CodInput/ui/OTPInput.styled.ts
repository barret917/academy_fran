import styled from 'styled-components';
import { Form } from 'antd';
import { FONT_SIZE_TITLE, FONT_WEIGHTS } from '@/shared/constants/fonts';
import { COLORS } from '@/shared/constants/colors';
import { MEDIA } from '@/shared/constants/media';

export const Container = styled.div`
  display: flex;
  gap: 10px;
  justify-content: center;
`;

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const TitleForm = styled.h3`
  font-weight: ${FONT_WEIGHTS.bold};
  font-size: ${FONT_SIZE_TITLE.xxxl};
  line-height: 70px;
  color: ${COLORS.black};
  text-align: center;

  ${MEDIA.main} {
    font-size: 32px;
    line-height: 60px;
  }

  ${MEDIA.tablet} {
    font-size: 28px;
    line-height: 50px;
  }
`;

export const FormAnt = styled(Form)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
`;

export const CodeInput = styled.input`
  width: 50px;
  height: 50px;
  font-size: 24px;
  text-align: center;
  border: 2px solid #a69249;
  border-radius: 8px;
  transition: border-color 0.3s ease;

  &:focus {
    border-color: #8b6f34;
    box-shadow: 0 0 5px rgba(139, 111, 52, 0.5);
  }
`;
