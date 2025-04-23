import styled from 'styled-components';
import { MEDIA } from '@/shared/constants/media';

export const FooterGlobalContainer = styled.div``;

export const FooterContainer = styled.div`
  color: white;
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
`;

export const FooterLogo = styled.img`
  width: 181px;

  ${MEDIA.phone} {
    width: 117px;
  }

  ${MEDIA.phone_small} {
    width: 97px;
  }
`;

export const Container = styled.div`
  display: grid;
  grid-template-columns: 50% 50%;
  gap: 30px;
  position: relative;

  ${MEDIA.main} {
    grid-template-columns: 100%;
  }
`;
export const LeftContainer = styled.div`
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 22px;
  ${MEDIA.phone} {
    gap: 10px;
  }
`;
export const RightContainer = styled.div`
  text-align: center;
  margin-bottom: 10px;

  /* ${MEDIA.main} {
    display: none;
  } */
`;
export const Title = styled.h1`
  color: #a69249;
  margin-bottom: 30px;

  ${MEDIA.main} {
    display: none;
  }
`;
export const ConnectWrapper = styled.div`
  display: flex;
  gap: 18px;

  ${MEDIA.main} {
    gap: 15.84px;
  }

  ${MEDIA.tablet} {
    gap: 10px;
  }
`;

export const PhoneContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  ${MEDIA.main} {
    justify-content: flex-start;
    gap: 20px;
  }

  ${MEDIA.phone} {
    gap: 10px;
    justify-content: space-between;
  }
`;
export const IconsPhone = styled.img`
  align-self: flex-start;
  padding-top: 5px;
`;
export const NumberContainer = styled.div`
  font-size: 18px;
`;
export const SocilaContainer = styled.div`
  display: flex;
  gap: 20px;

  ${MEDIA.phone} {
    gap: 10px;
  }
`;
export const ImageSocial = styled.img`
  width: 35px;
  height: 35px;

  ${MEDIA.tablet} {
    width: 24px;
    height: 24px;
  }
`;

export const Number = styled.p`
  ${MEDIA.tablet} {
    font-size: 14px;
  }
`;
export const ContainerFooterSmall = styled.div`
  display: flex;
  flex-direction: column;
  gap: 31px;

  ${MEDIA.main} {
    display: flex;
    justify-content: space-between;
  }
`;
export const MailContainer = styled.div`
  display: flex;
  gap: 20px;
  font-size: 20px;
  ${MEDIA.phone} {
    gap: 10px;
  }
`;
export const GeoContainer = styled.div`
  font-size: 18px;
`;

export const GeoContainerLocal = styled.div`
  display: flex;
  gap: 20px;
  ${MEDIA.phone} {
    gap: 10px;
  }
`;
export const GeoName = styled.p`
  font-weight: bold;
  font-size: 16px;
  margin-top: 8px;
  text-align: left;
`;
export const SvgContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  align-self: flex-start;
  ${MEDIA.main} {
    position: absolute;
    top: 0;
    right: 0;
  }

  ${MEDIA.tablet} {
    position: static;
  }
`;
export const SocialWebContainer = styled.div`
  display: flex;
  gap: 23px;

  ${MEDIA.tablet} {
    flex-wrap: wrap;
  }

  ${MEDIA.phone_small} {
    gap: 17px;
  }
`;
export const SvgSocial = styled.img`
  @media (max-width: 460px) {
    width: 40px;
    height: 40px;
  }
  ${MEDIA.phone_small} {
  }
`;

export const ContainerMyProject = styled.div`
  display: grid;
  grid-template-columns: 32% 32% 32%;
  overflow:hidden;
  gap: 30px;
  @media (max-width:1345px){
    gap:18px;
  }
  @media (max-width:500px){
    grid-template-columns:50% 50%;
  }

  ${MEDIA.phone_small}{
    grid-template-columns:100%
  }
`;
export const LogoImage = styled.img`
  width: 140px; 
  height: 80px; 
  object-fit: contain; 
  object-position: center;

  ${MEDIA.laptop}{
    width:120px;
    height:70px;
  }
`;

export const MiniFooterContainer = styled.div`
  display: flex;
  color: #a5a5a5;
  margin-top: 15px;
  align-items: center;
  justify-content: space-between;
  font-size: 16px;

  ${MEDIA.tablet} {
    flex-direction: column;
    gap: 10px;
  }
`;
export const InnContainer = styled.div`
  display: flex;
  flex-direction: column;
`;
export const AnotherDocumentContainer = styled.div`
  display: flex;
  gap: 20px;
  ${MEDIA.tablet} {
    /* display: none; */
  }

  ${MEDIA.phone}{
    flex-direction:column;
  }
`;
export const DoItTitle = styled.p`
  color: #a69249;
  font-size: 18px;
`;
export const TwoContainerFooter = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  ${MEDIA.laptop} {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
  }

  ${MEDIA.tablet} {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  ${MEDIA.phone} {
    /* display: none; */
  }
`;
export const Hr = styled.hr`
  margin-top: 20px;
`;
export const TextEmail = styled.p`

  ${MEDIA.tablet} {
    font-size: 16px;
  }

  ${MEDIA.phone}{
    font-size:14px;
  }
`;
export const SvgPayKiper = styled.img`
  width: 100px;
  height: 100px;
  object-fit: contain;
  align-self: flex-end;

  @media (max-width: 460px) {
    width: 50px;
    height: 50px;
  }
`;
export const TextCity = styled.p`
font-size:20px;
  align-self: flex-end;
  ${MEDIA.tablet} {
    font-size: 16px;
  }

  ${MEDIA.phone}{
    font-size:14px
  }
`;

export const SvgMail = styled.img`
  ${MEDIA.phone_small} {
    width: 20px;
    height: 16px;
  }
`;

export const SvgMaps = styled.img`
  ${MEDIA.phone_small} {
    width: 20px;
    height: auto;
  }
`;
export const DocText = styled.p`
  font-size: 18px;
  ${MEDIA.main} {
    font-size: 14px;
  }
`;
export const WrapperPay = styled.div`
display:flex;
justify-content:space-between;
align-items:center;

@media (max-width:1200px){
  flex-direction:column;
  gap:20px;
};

${MEDIA.phone_small}{
  gap:15px;
}
`;

export const TermsOfPaymant = styled.div`
display:flex;
gap:25px;
font-size:18px;
`;

export const TermsItem = styled.div`
border-bottom:1.5px solid grey;
a{
  color:white;
}
${MEDIA.phone}{
  font-size:15px;
}
${MEDIA.phone_small}{
  font-size:13px;
}
`;

export const CardsPay = styled.div`
display:flex;
gap:15px;
padding-bottom:20px;
`;

export const CardPay = styled.img`
  
    width: 85px;
    height: 45px; 
    object-fit: contain; 
    object-position: center;

    ${MEDIA.tablet}{
      width:65px;
      height:35px;
    }
    ${MEDIA.phone}{
      width:60px;
      height:30px;
    }
  ${MEDIA.phone_small}{
    width:50px;
    height:25px;
  }
`;