
import { MEDIA } from '@/shared/constants/media';
import styled from 'styled-components';

export const Layout = styled.div`
  display: flex;
  flex-direction: column;
  background: #f0f2f5;
  width: 100%;
  min-height: 100vh;
`;

export const Content = styled.main`
  flex: 1;
  /* padding: 24px; */
  background: #f3f3f3;
`;

export const Footer = styled.footer`
  padding: 24px 50px;
  color: rgba(0, 0, 0, 0.65);
  font-size: 14px;
  background-color: #1d1d1d;
  text-align: center;

  ${MEDIA.phone} {
    padding: 24px 13px;
  }
`;
