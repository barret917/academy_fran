import styled from 'styled-components';

import { Form, Input } from 'antd';
import {
  FONT_LINE_TITLE,
  FONT_SIZE_TITLE,
  FONT_WEIGHTS,
} from '@/shared/constants/fonts';
import { COLORS } from '@/shared/constants/colors';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 800px;
`;

export const FormAnt = styled(Form)``;

export const FormItem = styled(Form.Item)``;

export const TitleForm = styled.h3`
  font-weight: ${FONT_WEIGHTS.bold};
  font-size: ${FONT_SIZE_TITLE.xxxl};
  line-height: ${FONT_LINE_TITLE.huge};
  color: ${COLORS.black};
`;

export const InputPassword = styled(Input.Password)`
  border-radius: 60px;
  background: #ffffff;
  color: #595959;
  height: 44px;
`;