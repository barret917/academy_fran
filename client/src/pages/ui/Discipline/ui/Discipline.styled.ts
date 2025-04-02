import { MEDIA } from "@/shared/constants/media";
import styled from "styled-components";

export const TitleDiscipline = styled.h1`
  font-size: 50px;
  font-weight: 700;
  line-height: 80px;
  margin-bottom: 40px;
  align-self:center;
  ${MEDIA.laptop} {
    font-size: 40px;
  }

  ${MEDIA.tablet} {
    font-size: 36px;
  }

  ${MEDIA.phone} {
    font-size: 20px;
    line-height: 44px;
  }
`;

export const GridContainer = styled.div`
  display: grid;
  gap: 20px;
  width: 90%;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));

  @media (max-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 425px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: 320px) {
    grid-template-columns: 1fr;
  }
`;

export const Container = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const GridItemContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100%;
`;

export const ItemImage = styled.img`
  object-fit: contain;
  height: 200px;
`;

export const Text = styled.div`
  font-size: 32px;
  line-height: 44px;
  margin-top: 8px;
  font-weight: 700;
  text-align: center;
`;

export const GridItem = styled.div<{ $span?: number }>`
  grid-column: span ${({ $span }) => $span || 1};

  background: #fff;
  border-radius: 60px;
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.5);
  overflow: hidden;
  text-align: center;
  transition: transform 0.3s, box-shadow 0.3s;
  height: 300px;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 0 25px rgba(167, 146, 74, 0.6);
  }

  @media (max-width: 1440px) {
    height: 365px;
  }
  @media (max-width: 1024px) {
    height: 364px;
    grid-column: span 1 !important;
  }
  @media (max-width: 768px) {
    height: 338px;
  }
`;

export const getSpan = (index: number): number => {
  const row = Math.floor(index / 3);
  const pos = index % 3;

  if (row % 2 === 0) {
    return pos === 2 ? 2 : 1;
  } else {
    return pos === 0 ? 2 : 1;
  }
};