import styled from "styled-components";
import { COLORS } from "@/shared/constants/colors";
import {
  FONT_SIZE_TITLE,
  FONT_LINE_TITLE,
  FONT_WEIGHTS,
} from "@/shared/constants/fonts";
import { MEDIA } from "@/shared/constants/media";
import { Button as AntButton, Card } from "antd";

export const Container = styled.div`
  display: grid;
  grid-template-areas:
    "photo title"
    "photo description"
    "photo button";
  grid-template-columns: 50% 50%;
  gap: 30px;
  margin: 0 100px;

  ${MEDIA.phone} {
    display: flex;
    flex-direction: column;
    width: 85%;
    margin-left: auto;
    margin-right: auto;
  }
  ${MEDIA.phone_small}{
    width:90%;
  }
`;

export const WrapperImage = styled.div`
  grid-area: photo;
  width: 100%;
  height: 100%;

  img {
    width: 100%;
    height: auto;
    object-fit: cover;
  }
`;

export const Image = styled.img`
object-fit:cover;
`;

export const WrapperTitle = styled.div`
  display: flex;
  grid-area: title;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 16px;
`;

export const Title = styled.h3`
  background: ${COLORS.gradient};
  color: transparent;
  background-clip: text;
  font-size: ${FONT_SIZE_TITLE.huge};
  line-height: ${FONT_LINE_TITLE.huge} ${MEDIA.laptop} {
    font-size: ${FONT_SIZE_TITLE.xxxl};
    line-height: ${FONT_LINE_TITLE.xxl};
  }

  ${MEDIA.main} {
    font-size: ${FONT_SIZE_TITLE.xxl};
    line-height: ${FONT_LINE_TITLE.xxl};
  }

  ${MEDIA.tablet} {
    font-size: ${FONT_SIZE_TITLE.xl};
    line-height: ${FONT_LINE_TITLE.md};
  }

  ${MEDIA.phone} {
    font-size: ${FONT_SIZE_TITLE.lg};
    line-height: ${FONT_LINE_TITLE.xl};
  }

  ${MEDIA.phone_small} {
    font-size: ${FONT_SIZE_TITLE.md};
    line-height: ${FONT_LINE_TITLE.lg};
  }
`;

export const MiniTitle = styled.h5`
  color: ${COLORS.black};
  font-size: ${FONT_SIZE_TITLE.lg};
  line-height: ${FONT_LINE_TITLE.lg};
`;

export const WrapperDescription = styled.div`
  grid-area: description;
`;

export const WrapperDescriptionPhone = styled.div`
  margin: 20px 60px;
`;

export const Description = styled(Card)`
  /* margin: 20px 0px; */
  width: 100%;
  max-height: 300px;
  overflow: auto;
  font-size: 18px;
  direction: rtl;
  text-align: left;
  border: none;
  background-color: #f3f3f3;
  .ant-card-body {
    padding-top: 0 !important;
    ${MEDIA.main}{
      padding-left:20px;
      padding-right:0;
    }

    ${MEDIA.phone_small}{
      padding-left:17px;
    }
  }
  /* Стилизация скроллбара */
  &::-webkit-scrollbar {
    width: 5px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: #a69249;
    border-radius: 10px;
  };
  ${MEDIA.main}{
    font-size:16px;
  }
  ${MEDIA.phone_small}{
    font-size:14px;
  }
`;

export const Button = styled(AntButton)`
  grid-area: button;
  background: ${COLORS.gradient};
  color: white;
  border-radius: 50px;
  font-weight: ${FONT_WEIGHTS.bold};
  padding: 20px 30px;
  width: 100%;

  ${MEDIA.main} {
    margin-top: -50px;
  }

  ${MEDIA.phone} {
    margin-top: 10px;
  }
`;




