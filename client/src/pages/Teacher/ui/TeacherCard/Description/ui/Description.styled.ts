import styled from 'styled-components';
import { COLORS } from '@/shared/constants/colors';
import { Card } from 'antd';

export const Desc = styled.div`
  grid-area: description;
  display: flex;
  padding-top: 50px;
`;

export const Text = styled(Card)`
  width: 100%;
  max-height: 300px;
  overflow: auto;
  font-size: 20px;
  direction: rtl;
  text-align: left;
  border: none;
  background-color: #f3f3f3;
  .ant-card-body {
    padding-top: 0 !important;
  }
  /* Стилизация скроллбара */
  &::-webkit-scrollbar {
    width: 5px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: #a69249;
    border-radius: 10px;
  }
`;
