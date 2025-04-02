import styled from "styled-components";
import { MEDIA } from "@/shared/constants/media";

export const WrapperWidth = styled.div`
  width: 90%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

export const ListCard = styled.ul`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 36px;
  padding-top: 50px;

  ${MEDIA.tablet} {
    grid-template-columns: 1fr 1fr;
  }

  ${MEDIA.phone} {
    grid-template-columns: 1fr;
    grid-template-rows: auto;
  }
`;

export const TitleActions = styled.h4`
  font-size: 42px;
  font-weight: 700;
  line-height: 44px;
  max-width: 866px;

  ${MEDIA.tablet} {
    line-height: 54px;
  }

  ${MEDIA.phone} {
    font-size: 20px;
    line-height: 44px;
  }

  ${MEDIA.phone_small} {
    font-size: 18px;
    line-height: 34px;
  }
`;

export const Item = styled.li`
  border: none;
  box-shadow: 0 -2px 7px rgba(0, 0, 0, 0.08), 2px 5px 10px rgba(0, 0, 0, 0.25),
    -1px 7px 10px rgba(0, 0, 0, 0.25);

  border-radius: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px 30px;
  font-size: 18px;
  font-weight: 400;
  line-height: 28px;

  ${MEDIA.tablet} {
    font-size: 14px;
  }
  ${MEDIA.phone} {
    font-size: 16px;
  }
  ${MEDIA.phone_small} {
    font-size: 14px;
  }
`;
