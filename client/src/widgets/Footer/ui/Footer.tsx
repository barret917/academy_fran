import Watsapp from '@assets/icons/whatsapp.svg';
import Telegram from '@assets/icons/telegram.svg';
import Mail from '@assets/icons/main.svg';
import Youtube from '@assets/icons/youtube.svg';
import Vk from '@assets/icons/vk.svg';
import Tictok from '@assets/icons/tictok.svg';
import Phone from '@assets/icons/phone.svg';
import Logo from '@assets/icons/whitelogo.svg';
import Geo from '@assets/icons/geo.svg';
import comicadze from '@assets/icons/firma/comicadze.svg';
import firma from '@assets/icons/firma/frantuzShop.svg';
import fransyz from '@assets/icons/firma/fransuz.svg';
import kadr from '@assets/icons/firma/kadr.svg';
import pominko from '@/assets/icons/firma/pominki.svg';
import shashlandia from '@assets/icons/firma/shashlandia.svg';
import tyteda from '@assets/icons/firma/tyteda.svg';
import tytedatwo from '@assets/icons/firma/tyteda2.svg';
import wetop from '@assets/icons/firma/wetop.svg';
import yar from '@/assets/icons/firma/yar.svg';
import rutube from '@/assets/icons/firma/rutube 1.svg';
import pay from '@/assets/icons/firma/paykeeper 1.svg';

import {
  AnotherDocumentContainer,
  Container,
  ContainerFooterSmall,
  ContainerMyProject,
  DoItTitle,
  FooterContainer,
  FooterGlobalContainer,
  FooterLogo,
  GeoContainer,
  GeoContainerLocal,
  GeoName,
  IconsPhone,
  InnContainer,
  LeftContainer,
  LogoImage,
  MailContainer,
  MiniFooterContainer,
  NumberContainer,
  PhoneContainer,
  RightContainer,
  SocialWebContainer,
  SocilaContainer,
  Title,
  TwoContainerFooter,
  Number,
  ImageSocial,
  ConnectWrapper,
  SvgSocial,
  SvgContainer,
  TextEmail,
  TextCity,
  SvgMail,
  SvgMaps,
  DocText,
  SvgPayKiper,
  WrapperPay,
  TermsOfPaymant,
  CardsPay,
  CardPay,
  TermsItem,
  Hr,
} from './Footer.style';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <FooterGlobalContainer>
      <FooterContainer>
        <WrapperPay>
          <Link to="/">
            <FooterLogo src={Logo} />
          </Link>
          <TermsOfPaymant>
            <TermsItem>
              <Link to="">Правила оплаты</Link>
            </TermsItem>
            <TermsItem>
              <Link to="">Оплата</Link>
            </TermsItem>
            <TermsItem>
              <Link to="">Возврат</Link>
            </TermsItem>
          </TermsOfPaymant>
          <CardsPay>
            <CardPay src="/redPay.png" />
            <CardPay src="/logo-visa.png" />
            <CardPay src="/logo-mastercard.png" />
            <CardPay src="/logo-mir.png" />
          </CardsPay>
        </WrapperPay>
        <Container>
          <LeftContainer>
            <Title>Контакты</Title>
            <PhoneContainer>
              <ConnectWrapper>
                <IconsPhone src={Phone} />
                <NumberContainer>
                  <Number>+7 (495) 918-98-07</Number>
                  <Number>+7 (967) 161-04-44</Number>
                </NumberContainer>
              </ConnectWrapper>
              <SocilaContainer>
                <a href="https://t.me/academ_francuz">
                  <ImageSocial src={Telegram} />
                </a>
                <ImageSocial src={Watsapp} />
              </SocilaContainer>
            </PhoneContainer>
            <MailContainer>
              <SvgMail src={Mail} alt="email frantsuz" />
              <TextEmail>academy@frantsuz.ru</TextEmail>
            </MailContainer>
            <ContainerFooterSmall>
              <GeoContainerLocal>
                <SvgMaps src={Geo} alt="location frantsuz" />
                <TextCity>г. Москва ул. Сталеваров, 14к1</TextCity>
              </GeoContainerLocal>
              <GeoName>Развлекательный комплекс “Француз”</GeoName>

              <SvgContainer>
                <SocialWebContainer>
                  <a href="https://vk.com/acad_fr">
                    <SvgSocial src={Vk} alt="vk" />
                  </a>
                  {/* <SvgSocial src={Youtube} alt="youtube" /> */}
                  <SvgSocial src={Tictok} alt="tictok" />
                  <SvgSocial src={yar} alt="yar" />
                  <SvgSocial src={rutube} alt="rutube" />
                </SocialWebContainer>
                {/* <SvgPayKiper src={pay} alt="paykiper" /> */}
              </SvgContainer>
            </ContainerFooterSmall>
          </LeftContainer>
          <RightContainer>
            <Title>Наши проекты</Title>
            <ContainerMyProject>
              <a href="https://corp-pitanie.tyteda.ru/">
                <LogoImage src={tyteda} />
              </a>
              <a href="https://frantsuz-club.ru/">
                <LogoImage src={fransyz} />
              </a>
              <a href="">
                <LogoImage src={shashlandia} />
              </a>
              <a>
                <LogoImage src={firma} />
              </a>
              <a href="https://reiting.moscow/">
                <LogoImage src={kadr} />
              </a>
              <a href="https://wetop.ru/">
                <LogoImage src={wetop} />
              </a>
              <a href="https://dostavka-pominok.ru/">
                <LogoImage src={pominko} />
              </a>
              <a href="https://comicadze.ru/">
                <LogoImage src={comicadze} />
              </a>
              <a href="https://tyteda.ru/">
                <LogoImage src={tytedatwo} />
              </a>
              <a href="https://dali-khinkali.ru/">
                <LogoImage src="/dali.png" />
              </a>
              <a href="https://poyuvsegda.ru/">
                <LogoImage src="/karaoke.png" />
              </a>
            </ContainerMyProject>
          </RightContainer>
        </Container>
      </FooterContainer>
      <Hr />
      <MiniFooterContainer>
        <InnContainer>
          <p>ИП Авалян. В .Г</p>
          <p>ИНН: 502807103555</p>
        </InnContainer>
        <TwoContainerFooter>
          <AnotherDocumentContainer>
            <DocText>©Все права защищены</DocText>
            <DocText>Политика конфиденциальности</DocText>
            <DocText>Не является публичной офертой</DocText>
          </AnotherDocumentContainer>
          <DoItTitle>Сделано WeTop digital agency 2025</DoItTitle>
        </TwoContainerFooter>
      </MiniFooterContainer>
    </FooterGlobalContainer>
  );
};
