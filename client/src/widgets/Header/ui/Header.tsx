import { Link } from "react-router-dom";
import { useWindowSize } from "react-use";
import { Navigation } from "./Navigation";

import { menuItems } from "@/shared/constants/configHeader";
import { ContactForm } from "@shared/ui/FormSubmit/ui/ContactForm";
import { sizeAdaptiv } from "@/shared/constants/sizes";
import { Authentication } from "@/features/Auth";
import { useUserStore } from "@/entities/User/model";

import {
  StyledHeader,
  ConnectHeader,
  WrapperHeader,
  ButtonConnect,
  ButtonCurcle,
  Logo,
  WrapperWidthHeader,
  WrapperLoginForm,
  ModalWindow,
  ModalLogin,
  IconUser,
} from "./Header.style";
import PersonPlus from "@assets/icons/personPlus.svg";
import {  useState } from "react";


export const Header: React.FC = () => {
  const { visibleModalLogin, setVisibleModalLogin } = useUserStore();
  const { width } = useWindowSize();
  const accessToken = useUserStore((state) => state.accessToken);
  const user = useUserStore((state: any) => state.user);
  const [visibleModalBid, setVisibleModalBid] = useState(false)
 

  const handleCloseForm = () => {
    setVisibleModalBid(false);
  };
  const handleOpenForm = () => {
    setVisibleModalBid(true);
  };
  const handleCloseFormLogin = () => {
    setVisibleModalLogin(true);
  };
  const handleOpenFormLogin = () => {
    setVisibleModalLogin(true);
  };

  return (
    <>
      <WrapperHeader>
        <WrapperWidthHeader>
          <StyledHeader>
            <Link to="/">
              <Logo>
                <img src="/Group 13965.svg" alt="logo" />
              </Logo>
            </Link>
            <Navigation items={menuItems} />
            <ConnectHeader>
              {width >= sizeAdaptiv.phone && (
                <ButtonConnect onClick={handleOpenForm}>
                  <span className="button-text">ОБРАТНЫЙ ЗВОНОК</span>
                  <img className="button-iconColl" src="/iconColl.svg" />
                </ButtonConnect>
              )}

              {accessToken != null ? (
                <>
                  {user.role === "admin" && (
                    <Link to={`/profile/admin`}>
                      <IconUser />
                    </Link>
                  ) }
                  {user.role === "teacher" && (
                    <Link to={`/teacher/${user?.id}`}>
                      <IconUser />
                    </Link>
                  ) }
                  {user.role === "user" && (
                    <Link to={`/profile/${user?.id}`}>
                      <IconUser />
                    </Link>
                  ) }
                </>
              ) : (
                <ButtonCurcle onClick={handleOpenFormLogin}>
                  <img src={PersonPlus} alt="personPlus" />
                </ButtonCurcle>
              )}
            </ConnectHeader>
          </StyledHeader>
        </WrapperWidthHeader>
      </WrapperHeader>

      <ModalWindow
        open={visibleModalBid}
        className="modal-wrapper"
        onCancel={handleCloseForm}
        centered={true}
        destroyOnClose={true}
        footer={false}
      >
        <ContactForm />
      </ModalWindow>

      <ModalLogin
        open={visibleModalLogin}
        centered={true}
        footer={null}
        onCancel={handleCloseFormLogin}
        destroyOnClose={true}
      >
        <WrapperLoginForm>
          <Authentication />
        </WrapperLoginForm>
      </ModalLogin>
    </>
  );
};
