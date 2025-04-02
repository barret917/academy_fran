import styled from "styled-components";
import { Card } from "antd";

export const Container = styled.div`
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
`;

export const Title = styled.h1`
  font-size: 24px;
  color: #333;
  text-align: center;
  margin-bottom: 20px;
`;

export const CourseCard = styled(Card)`
  margin-bottom: 20px;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
`;

export const CourseTitle = styled.h2`
  font-size: 20px;
  color: #333;
  margin-bottom: 10px;
`;

export const Schedule = styled.p`
  font-size: 16px;
  color: #666;
  margin-bottom: 10px;
`;

export const ProgressContainer = styled.div`
  display: flex;
  align-items: center;
`;

export const ProgressText = styled.span`
  margin-left: 10px;
  font-size: 14px;
  color: #666;
`;
