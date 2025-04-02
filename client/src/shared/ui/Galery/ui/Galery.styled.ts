// Galery.styled.ts
import styled from 'styled-components';
import { Carousel } from 'antd';

export const GaleryContainer = styled.div`
  width: 90%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 0;

  @media (max-width: 768px) {
    width: 95%;
    padding: 20px 0;
  }
`;

export const TitleGalery = styled.h1`
  font-size: clamp(1.5rem, 4vw, 2.5rem);
  margin-bottom: 2rem;
  text-transform: uppercase;
  text-align: center;
  color: #333;
`;

export const BlockCarousel = styled(Carousel)`
  .slick-list {
    border-radius: 20px;
    overflow: hidden;
    margin: 0 -10px;
    padding: 20px 0 !important;
  }

  .slick-slide > div {
    padding: 0 10px;
  }

  .slick-track {
    display: flex;
    align-items: center;
  }

  .slick-arrow {
    z-index: 1;
    width: 40px;
    height: 40px;

    &::before {
      font-size: 24px;
      color: #333;
    }

    &:hover::before {
      color: #000;
    }
  }

  .slick-dots {
    bottom: -30px;

    li button::before {
      font-size: 12px;
    }
  }
`;

export const SlideContainer = styled.div`
  position: relative;
  width: 100%;
  padding-top: 56.25%; /* 16:9 Aspect Ratio */
  border-radius: 15px;
  overflow: hidden;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.02);
  }
`;

export const Image = styled.img`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  border-radius: 15px;
 
`;
