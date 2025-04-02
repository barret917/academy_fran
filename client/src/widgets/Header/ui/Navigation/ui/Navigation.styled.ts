import styled from 'styled-components';
import { MEDIA } from '@/shared/constants/media';

export const NavMenu = styled.nav`
  display: flex;
`;

export const NavList = styled.ul`
  display: flex;
  flex-direction: row;
  gap: 20px;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 1044px) {
    gap: 80px;
  }

  ${MEDIA.tablet} {
    gap: 45px;
  }

  @media (max-width: 600px) {
    gap: 25px;
  }
`;

export const NavItemElement = styled.button`
  cursor: pointer;
  border: none;
  background: transparent;
  display: flex;
  align-items: center;
  gap: 5px;
`;

export const NavLink = styled.a`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const IconWrapper = styled.div``;

export const Icon = styled.img`
${MEDIA.phone_small}{
  width:14px
}
`;

export const NavText = styled.span`
  color: black;
  ${MEDIA.main} {
    font-size: 14px;
  }
  @media (max-width: 1200px) {
    display: none;
  }
`;
