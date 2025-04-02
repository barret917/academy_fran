import styled from "styled-components";
import { MEDIA } from "@/shared/constants/media";
import { COLORS } from "@/shared/constants/colors";

export const Container = styled.div`
  grid-area: info;
  /* height: 90vh; */
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 30px;
  max-width: 437px;
  position: relative;
`;
export const WrapperItems = styled.ul`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-around;
  height: 70%;
  gap: 4px;

  ${MEDIA.laptop} {
    gap: 56px;
  }

  ${MEDIA.main} {
    gap: 40px;
  }

  ${MEDIA.tablet} {
    gap: 16px;
  }

  ${MEDIA.phone} {
    gap: 20px;
  }

  ${MEDIA.phone_small} {
    gap: 16px;
  }
`;

export const FirstName = styled.div`
  font-size: 32px;
  line-height: 44px;
  font-weight: 700;
  background: ${COLORS.gradient};
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-left: 35px;

  ${MEDIA.tablet} {
    font-size: 24px;
    line-height: 30px;
  }

  ${MEDIA.phone} {
    font-size: 20px;
    line-height: 36px;
  }

  ${MEDIA.phone_small} {
    font-size: 15px;
    line-height: 22px;
  }
`;

export const LastName = styled.div`
  color: ${COLORS.brown};
  font-size: 32px;
  line-height: 44px;
  font-weight: 700;
  opacity: 0.9;

  ${MEDIA.tablet} {
    font-size: 24px;
    line-height: 30px;
  }

  ${MEDIA.phone} {
    font-size: 20px;
    line-height: 36px;
  }

  ${MEDIA.phone_small} {
    font-size: 15px;
    line-height: 22px;
  }
`;

export const NameBox = styled.div`
  ${MEDIA.tablet} {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    align-self: center;
  }
`;
