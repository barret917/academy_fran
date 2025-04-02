import styled from "styled-components";
import { Layout, Button, Modal } from "antd";
const { Header } = Layout;
import { FONTS, FONT_WEIGHTS } from "@/shared/constants/fonts";
import { MEDIA } from "@/shared/constants/media";
import { UserOutlined } from '@ant-design/icons';
import { COLORS } from "@/shared/constants/colors";


export const StyledHeader = styled(Header)`
  display: flex;
  justify-content: space-between;
  flex-direction: row;
  align-items: center;
  background-color: inherit;
  min-height: auto;
  height: auto;
  padding: 15px 20px;

  ${MEDIA.phone} {
    padding: 15px 9px;
  }
`;

export const Logo = styled.div`
  height: auto;
  max-width: 187px;
  display: flex;
  justify-content: center;
  align-items: center;
  img {
    ${MEDIA.tablet} {
      width: 120px !important;
    }
    ${MEDIA.phone} {
      width: 70px !important;
    }
    ${MEDIA.phone_small} {
      width: 73px;
    }
  }
`;
export const NavMenu = styled.nav``;

export const NavList = styled.ul`
  display: flex;
  flex-direction: row;
  align-items: center;
  background: transparent;
  border-bottom: none;
  font-family: ${FONTS.primary};
  font-size: 18px;
  line-height: 21.94px;
  gap: 16px;
  @media (max-width: 1440px) {
    font-size: 16px;
  }
`;

export const ConnectHeader = styled.div`
  display: flex;
  gap: 16px;
  align-items:center;
  ${MEDIA.phone} {
    gap: 3px;
  }
`;
export const WrapperHeader = styled.div`
  background: #d9d9d9;
`;

export const ButtonConnect = styled(Button)`
  border-radius: 30px;
  font-family: ${FONTS.primary};
  font-weight: ${FONT_WEIGHTS.bold};
  font-size: 18px;
  line-height: 28px;
  padding: 29px 20px;
  .button-iconColl {
    display: none;
  }
  @media (max-width: 1440px) {
    border-radius: 100%;
    padding: 30px 20px;
    display: flex;
    justify-content: center;
    align-items: center;

    .button-iconColl {
      display: inline-block;
    }
    .button-text {
      display: none;
    }
  }
  ${MEDIA.tablet} {
    padding: 20px 10px;
  }
`;
export const ButtonCurcle = styled(Button)`
  border-radius: 100%;
  padding: 30px 20px;
  display: flex;
  justify-content: center;
  align-items: center;

  ${MEDIA.tablet} {
    padding: 20px 10px;
  }
`;

export const MenuIcon = styled.div`
  svg {
    width: 24px;
    height: 24px;

    @media (max-width: 768px) {
      width: 18px;
      height: 18px;
    }
  }
`;

export const ModalSubmit = styled(Button)`
  background: linear-gradient(to bottom, #a69249, #5b4b32);
`;

export const ModalWindow = styled(Modal)`
  .ant-modal-content {
    width: 100%;
    max-width: 782px;
    height: auto;
    border-radius: 50px;
    padding: 24px;
  }

  @media (max-width: 768px) {
    .ant-modal-content {
      padding: 16px;
      
    }
  }

  .ant-modal-body {
    overflow: hidden;
  }

  .ant-modal-content::before {
    content: '';
    position: absolute;
    top: -10px;
    left: -10px;
    width: calc(100% + 20px);
    height: calc(100% + 20px);
    background: linear-gradient(to bottom, #a69249, #5b4b32);
    z-index: -1;
    border-radius: 60px;
  }
`;


export const WrapperWidthHeader = styled.div`
  max-width: 90%;
  margin: 0 auto;

  ${MEDIA.tablet} {
    max-width: 95%;
  }
  ${MEDIA.phone} {
    max-width: 100%;
  }
`;

export const ModalLogin = styled(Modal)`
  .ant-modal-content {
    width: 916px;
    height: 729px;
    border-radius: 50px;
    transform: translateX(-20%);
    padding: 0px;

    ${MEDIA.main}{
    width:622px;
    height:495px;
    transform:translateX(0%)
    }
    ${MEDIA.tablet}{
      transform:translateX(0%);
      width:100%;
      height:auto;
    }
  
  }
  .ant-modal-body {
    width: 100%;
    height: 100%;
    border-radius: 50px;
  }
`;
export const WrapperLoginForm = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 50px;
  background: #d9d9d9;
  overflow: hidden;
  padding:30px 0px
`;

export const IconUser = styled(UserOutlined)`
background:${COLORS.gradient};
font-size:20px;
border-radius:50%;
padding:21px 21px;

${MEDIA.tablet}{
  padding:10.5px 10.5px;
}
`