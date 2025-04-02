import { Button, Card } from "antd";
import styled from "styled-components";

export const Container = styled.div`
  padding: 20px;
  max-width: 1200px;
  margin: 100px auto;
`;

export const Title = styled.h1`
  font-size: 24px;
  color: #333;
  margin-bottom: 20px;
  text-align: center;
`;

export const CertificatesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 20px;
`;

export const CertificateCard = styled(Card)`
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.05);
  }
`;

export const CertificateImage = styled.img`
  width: 100%;
  border-radius: 8px;
`;

export const AddCertificateButton = styled(Button)`
  width: 100%;
  height: 200px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 18px;
  border: 2px dashed #ccc;
  border-radius: 8px;
  background-color: #f9f9f9;

  &:hover {
    border-color: #1890ff;
    color: #1890ff;
  }
`;