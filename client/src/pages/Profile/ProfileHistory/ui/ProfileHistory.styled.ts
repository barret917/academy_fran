import { Table } from "antd";
import styled from "styled-components";

interface DataType {
  key: string;
  orderId: string;
  date: string;
  status: string;
  amount: string;
}
export const Container = styled.div`
  padding: 20px;
  max-width: 1200px;
  margin: 50px auto;
`;

export const Title = styled.h1`
  font-size: 24px;
  color: #333;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    font-size: 20px;
    text-align: center;
  }
`;

export const ResponsiveTable = styled(Table<DataType>)`
  @media (max-width: 768px) {
    .ant-table-thead {
      display: none; 
    }

    .ant-table-tbody > tr {
      display: block;
      margin-bottom: 20px;
      border: 1px solid #f0f0f0;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .ant-table-tbody > tr > td {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px;
      border-bottom: 1px solid #f0f0f0;
      text-align: right;
    }

    .ant-table-tbody > tr > td::before {
      content: attr(data-label); 
      float: left;
      font-weight: bold;
      text-transform: uppercase;
      margin-right: 10px;
      color: #333;
    }
  }
`;