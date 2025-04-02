import styled from "styled-components";
import { Collapse } from 'antd';

export const StyledCollapse = styled(Collapse)`
  background: #f5f5f5;
  border: none;
  max-width: 90%;
  margin: 0 auto;

  .ant-collapse-item {
    border-bottom: 1px solid #e0e0e0;
    background: #f5f5f5 !important;
    color:black;
  }

  .ant-collapse-header {
    font-size: 16px;
    font-weight: 500;
    display: flex !important;
    flex-direction: row-reverse;
    justify-content: space-between;
    align-items: center;
    padding: 16px;
  }

  .ant-collapse-expand-icon {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    width: 32px !important;
    height: 32px !important;

    border-radius: 50%;
    background: white;
    border: 1px solid #ddd;
    box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.1);
    margin-left: auto;
    padding-left: 10px;
  }

  .ant-collapse-content-box {
    padding: 16px;
  }
`;

export const FAQWrapper = styled.div`
  background: #f5f5f5;
  /* padding: 40px 20px; */
`;

export const Title = styled.h2`
  text-align: center;
  font-weight: bold;
  font-size: 25px;
  margin-bottom: 20px;
`;