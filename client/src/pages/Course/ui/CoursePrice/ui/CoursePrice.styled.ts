import styled from "styled-components";
import { FONT_WEIGHTS } from "@/shared/constants/fonts";
import { FONT_SIZE_TITLE } from "@/shared/constants/fonts";
import { MEDIA } from "@/shared/constants/media";
import { COLORS } from "@/shared/constants/colors";

export const Title = styled.h4`
  font-weight: ${FONT_WEIGHTS.bold};
  font-size: ${FONT_SIZE_TITLE.xxxl};
  margin-top: 30px;
  text-align: center;
`;

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  width: 90%;
  margin-left: auto;
  margin-right: auto;
`;
export const OnePrice = styled.div`
  display: flex;
  width: 100%;
  border-bottom: 3px solid #a69249;
  justify-content: space-between;
  gap: 20px;
`;
export const Description = styled.p`
  font-size: 30px;
  font-family:'Poppins'sans-serif;
  ${MEDIA.tablet} {
    font-size: 24px;
  }
`;
export const Price = styled.p`
  font-size: 30px;
  background:${COLORS.gradient};
  color:transparent;
  background-clip:text;
  font-weight:700;
  ${MEDIA.tablet} {
    font-size: 24px;
  }
`;
