import { MEDIA } from "@/shared/constants/media";
import styled from "styled-components";
import { motion } from 'framer-motion';
import { COLORS } from '@/shared/constants/colors';

export const Image = styled.img`
  width: 200px;
  height: 200px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 15px;
  margin-left: auto;
  margin-right: auto;

  display: flex;
  justify-content: center;
  @media (max-width: 1024px) {
    width: 200px;
    height: 200px;
    display: flex;
    justify-content: center;
  }
`;

export const Name = styled.h3`
  margin: 10px 0 5px;
  font-size: 1.7rem;
  font-weight: 600;

  @media (max-width: 1024px) {
    font-size: 1rem;
  }
`;

export const Role = styled.p`
  margin: 0;
  font-size: 1.2rem;
  opacity: 0.9;
  text-align: center;

  @media (max-width: 1024px) {
    font-size: 0.8rem;
  }
`;

export const CarouselContainer = styled.div`
  width: 100%;
  margin: 0 auto;
  position: relative;
  overflow: hidden;
  padding: 40px 0;
`;

export const SlideWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-around;
  transition: transform 0.5s ease;
  gap: 30px;
  padding: 20px 0;
`;

interface SlideProps {
  isCurrent: boolean;
}

export const Slide = styled(motion.div)<SlideProps>`
  flex: 0 0 300px;
  transform: ${({ isCurrent }) => (isCurrent ? 'scale(1.1)' : 'scale(0.85)')};
  filter: ${({ isCurrent }) => (isCurrent ? 'blur(0)' : 'blur(4px)')};
  opacity: ${({ isCurrent }) => (isCurrent ? 1 : 0.6)};
  transition: all 0.5s ease;
  z-index: ${({ isCurrent }) => (isCurrent ? 2 : 1)};

  .card-content {
    background: ${COLORS.gradient};
    border-radius: 20px;
    padding: 20px;
    height: 400px;
    width: 500px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: white;

    ${MEDIA.tablet} {
      width: 90%;
      margin-left: auto;
      margin-right: auto;
    }
  }
`;

export const Container = styled.div`
  h2 {
    ${MEDIA.phone} {
      font-size: 25px !important;
      margin-bottom: 0px !important;
    }
  }
`;

export const Button = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  color: white;
  font-size: 24px;
  cursor: pointer;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;

  &:hover {
    background: #0056b3;
  }

  &.prev {
    left: 20px;
  }

  &.next {
    right: 20px;
  }

  @media (max-width: 768px) {
    width: 40px;
    height: 40px;
    font-size: 20px;
  }
`;

