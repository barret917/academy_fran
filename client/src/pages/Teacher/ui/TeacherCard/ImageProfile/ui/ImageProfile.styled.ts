import { MEDIA } from "@/shared/constants/media";
import styled from "styled-components";

export const PhotoWrapper = styled.div`
  grid-area: photo;
  width: 600px;
  height: auto;
  margin-left: auto;
  margin-right: auto;
  ${MEDIA.laptop} {
    width: 100%;
  }
  img {
    width: 100%;
    height: 100%;
    border-radius: 60px;
    object-fit: cover;
  }
`;

export const Image = styled.img``;
