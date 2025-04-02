import styled from 'styled-components';
import { Form, Input } from 'antd';
import { FONT_WEIGHTS } from '@/shared/constants/fonts';
import { FONT_SIZE_TITLE, FONT_LINE_TITLE } from '@/shared/constants/fonts';
import { COLORS } from '@/shared/constants/colors';


export const TitleForm = styled.h3`
  font-weight: ${FONT_WEIGHTS.bold};
  font-size: ${FONT_SIZE_TITLE.xxxl};
  line-height: ${FONT_LINE_TITLE.huge};
  color: ${COLORS.black};
`;

export const Container = styled.div`
display:flex;
flex-direction:column;
justify-content:center;
align-items:center;
width: 800px;

`;

export const FormAnt = styled(Form)`
  display: grid;
  gap: 16px;
  width: 100%;


  grid-template-columns: 1fr;
  grid-template-areas:
    'email'
    'password'
    'confirmPassword'
    'name'
    'surname'
    'phone';

  @media (min-width: 426px) {
    grid-template-columns: repeat(2, 1fr);
    grid-template-areas:
      'email name'
      'password surname'
      'confirmPassword phone';
  }
`;

export const StyledFormItem = styled(Form.Item)`
  width: 100%;
  display: flex;
  flex-direction: column; /* Антидизайн по умолчанию использует flex, нужен column */

  &[data-area='email'] {
    grid-area: email;
  }
  &[data-area='password'] {
    grid-area: password;
  }
  &[data-area='confirmPassword'] {
    grid-area: confirmPassword;
  }
  &[data-area='name'] {
    grid-area: name;
  }
  &[data-area='surname'] {
    grid-area: surname;
  }
  &[data-area='phone'] {
    grid-area: phone;
  }
`;

export const InputPassword = styled(Input.Password)`
  border-radius: 60px;
  background: #ffffff;
  color: #595959;
  height: 44px;
`;

export const InputAnt = styled(Input)`
  border-radius: 60px;
  background: #ffffff;
  color: #595959;
  height: 44px;
`;

