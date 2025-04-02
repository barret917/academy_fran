import { COLORS } from '@/shared/constants/colors';
import { MEDIA } from '@/shared/constants/media';
import styled, { keyframes } from 'styled-components';

const moveRight = keyframes`
  0% { transform: translateX(-100vw); }  
  100% { transform: translateX(100vw); } 
`;

export const HeroContainer = styled.section`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background-color: #1d1d1d;
  overflow: hidden;
  position: relative;
  ${MEDIA.laptop}{
    height:965px;
  }
  ${MEDIA.main}{
    height:653px;
  }
  ${MEDIA}{
    height:770px;
  }
  ${MEDIA.phone}{
    height:686px;
  }
  ${MEDIA.phone_small}{
    height:423px;
  }
`;

export const MovingLine = styled.div<{
  $width: number;
  $color: string;
  $duration: number;
  $top: number;
}>`
  position: absolute;
  height: 3px;
  width: ${({ $width }) => $width}px;
  background-color: ${({ $color }) => $color};
  top: ${({ $top }) => $top}%;
  animation: ${moveRight} ${({ $duration }) => $duration}s linear infinite;
`;

export const Line1 = styled(MovingLine)`
  top: 20%;
  background-color: red;
  animation-duration: 0.1s;
  z-index: 1;
`;

export const Line2 = styled(MovingLine)`
  top: 40%;
  background-color: blue;
  animation-duration: 0.3s;
  z-index: 1;
`;

export const Line3 = styled(MovingLine)`
  top: 60%;
  background-color: green;
  animation-duration: 0.1s;
  z-index: 1;
`;

export const Line4 = styled(MovingLine)`
  top: 80%;
  background-color: yellow;
  animation-duration: 0.3s;
  z-index: 1;
`;

export const Container = styled.div`
  text-align: center;
  position: relative;
  z-index: 2;
`;

export const Title = styled.h1`
  font-size: 78px;
  color: white;
  text-transform: uppercase;
  z-index: 100;
  ${MEDIA.tablet} {
    font-size: 30px;
  }
  ${MEDIA.phone} {
    font-size: 24px;
  }
`;

export const Desctiption = styled.p`
  font-size: 34px;
  color: rgb(166, 146, 73);
  z-index: 100;

  ${MEDIA.tablet} {
    font-size: 20px;
  }
  ${MEDIA.phone} {
    font-size: 14px;
  }
`;

export const Button = styled.button`
  margin-top: 20px;
  padding: 10px 20px;
  font-size: 18px;
  background:${COLORS.gradient};
  border: none;
  cursor: pointer;
  transition: 0.3s;
  border-radius: 30px;
  width: 500px;
  height: 68px;
  font-size: 20px;
  font-weight: 700;
  text-transform: uppercase;
  color: white;
  &:hover {
    background-color: #b59f3b;
  }

  ${MEDIA.tablet} {
    width: 350px;
    height: 40px;
    padding: 0px;
  }
  ${MEDIA.phone} {
    width: 202px;
    height: 45px;
    font-size: 16px;
  }

  &::after {
    content: 'Записаться на пробное занятие';
    ${MEDIA.tablet} {
      content: 'Записаться';
    }
  }
`;
