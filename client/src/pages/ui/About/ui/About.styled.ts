import { MEDIA } from "@/shared/constants/media";
import styled from "styled-components";

export const Video = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;
export const VideoBlock = styled.div`
  border-radius: 20px;
`;

export const DesctiptionBlock = styled.div`
  max-width: 725px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  ${MEDIA.main} {
    width: 100%;
  }
`;

export const Des1 = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  line-height: 55px;
  font-size: 32px;

  ${MEDIA.laptop} {
    font-size: 28px;
  }

  ${MEDIA.phone} {
    font-size: 18px;
    line-height: 24px;
  }

  ${MEDIA.phone_small} {
    font-size: 16px;
  }
`;

export const AboutTitle = styled.h3`
  font-size: 50px;
  font-weight: 700;
  margin-top: 25px;
  margin-bottom: 25px;
  text-align: center;

  ${MEDIA.main} {
    font-size: 36px;
    margin-top: 0px;
    margin-bottom: 0px;
  }

  ${MEDIA.tablet} {
    font-size: 30px;
  }

  ${MEDIA.phone} {
    font-size: 20px;
  }

  ${MEDIA.phone_small} {
    font-size: 18px;
  }
`;

export const AboutContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;
export const AboutBlock = styled.div`
  margin-top: 30px;
  gap: 93px;
  width: 80%;
  display: grid;
  grid-template-columns: 50% 50%;

  ${MEDIA.laptop} {
    display: flex;
    flex-direction: column;
    gap: 77px;
  }
`;
