import { COLORS } from "@/shared/constants/colors";
import { MEDIA } from "@/shared/constants/media";
import styled from "styled-components";

export const ProfileContainer = styled.div`
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 30px;
  margin: 200px 50px;

  ${MEDIA.tablet} {
    margin: 80px 50px;
  }
`;

export const ProfileTitle = styled.h1`
  font-size: 50px;
  text-transform: uppercase;
  ${MEDIA.tablet}{
    font-size:2em;
  }
`;
export const ProfileDescription = styled.p`
  color: #a69249;
  font-size: 20px;
  font-weight: 700;
`;

export const ProfileMenuContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  width: 100%;

  ${MEDIA.laptop} {
    display: grid;
    grid-template-columns: 49% 49%;
    justify-items: center;
  }
  ${MEDIA.tablet} {
    display: grid;
    grid-template-columns: 100%;
    margin-left: auto;
    margin-right: auto;
  }
`;

export const ProfileBlockMenu = styled.div`
  height: 204px;
  width: 372px;
  border-radius: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: white;
  border: 4px solid #a69249;
  border-radius: 10px;
  box-sizing: border-box;
  font-size: 23px;
  font-weight: 700;
  &:hover {
    background: ${COLORS.gradient};
    color: white;
    border: none;
    a {
      color: white;
    }
  }
  ${MEDIA.laptop} {
    width: 100%;
  }
  ${MEDIA.tablet} {
    width: 100%;
  }
`;

export const TitleProposal = styled.p`
  font-weight: 400;
  font-size: 32px;
`;
export const ContainerProposal = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 30px;
  ${MEDIA.tablet} {
    display: flex;
    flex-direction: column;
  }
`;
export const ButtonProposal = styled.button`
  border-radius: 50px;
  background: ${COLORS.gradient};
  width: 280px;
  height: 76px;
  color: white;
  font-size: 20px;
  border: none;
  a {
    color: white;
  }
`;
