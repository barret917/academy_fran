import styled from "styled-components";
import { COLORS } from "@/shared/constants/colors";
import { MEDIA } from "@/shared/constants/media";
import { Button as AntButton } from "antd";

export const WrapperWidth = styled.div`
  max-width: 80%;
  margin: 0 auto;
  padding: 80px 0;
  display: flex;
  gap: 100px;
  flex-direction: column;
  /* background-color: #f3f3f3; */

  ${MEDIA.phone_small} {
    gap: 40px;
  }
`;

export const ContainerCardTeacher = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
  grid-template-areas:
    "info photo"
    "info description";

  /* ${MEDIA.main}{
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    grid-template-areas:
      "info photo"
      "description description";
    align-items: start;
    justify-items: start;
  } */

  ${MEDIA.main} {
    grid-template-columns: 1fr;
    grid-template-areas:
      "photo"
      "info"
      "description";
    place-items: center;
  }
`;

export const Button = styled(AntButton)`
  background: ${COLORS.gradient};
  border-radius: 50px;
  padding: 34px 50px;
  font-size: 18px;
  font-weight: 700;
  line-height: 28px;
  color: #ffffff;
  font-family: "Montserrat" sans-serif;
  align-self: center;

  ${MEDIA.phone_small} {
    font-size: 16px;
    line-height: 16, 5px;
    padding: 27px 15px;
  }
`;
