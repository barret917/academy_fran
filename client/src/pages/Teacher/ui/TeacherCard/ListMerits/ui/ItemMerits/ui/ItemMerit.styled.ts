import styled from 'styled-components';
import MascaIcon from '@/assets/icons/maska.svg?react';

import { MEDIA } from '@/shared/constants/media';

export const Item = styled.li`
  position: relative;
  font-size: 20px;
  line-height: 32px;
  font-weight: 700;
  padding-left: 40px;
`;
export const IconWrapper = styled(MascaIcon)`
  position: absolute;
  left: 0;
  top: 25%;
  transform: translateY(-50%);
  width: 26px;
  height: 26px;

  ${MEDIA.main} {
    width: 26px;
    height: 26px;
  }

  ${MEDIA.tablet} {
    width: 16px;
    height: 16px;
  }

  ${MEDIA.phone} {
    width: 14px;
    height: 14px;
  }
`;
