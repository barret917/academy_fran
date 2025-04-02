import styled, { keyframes } from 'styled-components';
import { MEDIA } from '@/shared/constants/media';

// Анимация движения вправо
const moveRight = keyframes`
  0% { transform: translateX(-100vw); }
  100% { transform: translateX(100vw); }
`;

// Контейнер для блока
export const OneLessonBlock = styled.div`
  height: 561px;
  margin-top: 60px;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  position: relative;
  overflow: hidden;
  background-color: #1d1d1d;


  ${MEDIA.phone}{
    height:473px
  }

`;

// Контейнер для текста
export const OneLessonBlockText = styled.div`
  text-align: center;
  z-index: 2;
`;

// Заголовок
export const LessonTitle = styled.p`
  color: #a69249;
  font-size: 45px;
  z-index: 5;
  font-weight: 700;

  ${MEDIA.tablet}{
   
  }

  ${MEDIA.main} {
    font-size: 40px;
  }
  ${MEDIA.phone}{
    font-size:24px;
  }
  ${MEDIA.phone_small} {
    font-size: 20px;
  }
`;

// Описание
export const LessonDescription = styled.p`
  color: white;
  font-size: 60px;
  z-index: 5;
  font-weight: 700;

  ${MEDIA.main} {
    font-size: 40px;
    margin-top: -10px;
  }

  ${MEDIA.phone_small} {
    font-size: 36px;
  }
`;


export const LessonButton = styled.button`
  background-color: #a69249;
  height: 50px;
  width: 200px;
  border-radius: 50px;
  color: white;
  font-size: 18px;
  border: none;
  cursor: pointer;
  transition: 0.3s;
  text-transform: uppercase;
  z-index: 5;
  font-weight: 700;
  margin-top: 45px;
  a {
    color: white;
  }
  &:hover {
    background-color: #8a7a3d;
  }
  ${MEDIA.phone} {
  }
  ${MEDIA.phone_small} {
    width: 195px;
    height: 45px;
    font-size: 16px;
    margin-top: 54px;
  }
`;

// Анимированные линии с транзиентными пропсами
export const MovingLine = styled.div<{
  $top: number;
  $duration: number;
  $color: string;
}>`
  position: absolute;
  height: 3px;
  width: 200px;
  background-color: ${({ $color }) => $color};
  top: ${({ $top }) => $top}%;
  animation: ${moveRight} ${({ $duration }) => $duration}s linear infinite;
`;
