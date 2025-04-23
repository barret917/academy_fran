import * as Styled from './Footer.style';
import Watsapp from '@assets/icons/whatsapp.svg';
import Telegram from '@assets/icons/telegram.svg';
import Mail from '@assets/icons/main.svg';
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
import rutube from '@assets/icons/firma/rutube 1.svg';

import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <Styled.FooterGlobalContainer>
      <Styled.FooterContainer>
        <Styled.WrapperPay>
          <Link to="/">
            <Styled.FooterLogo src={Logo} />
          </Link>
          <Styled.TermsOfPaymant>
            <Styled.TermsItem>
              <Link to="">Правила оплаты</Link>
            </Styled.TermsItem>
            <Styled.TermsItem>
              <Link to="">Оплата</Link>
            </Styled.TermsItem>
            <Styled.TermsItem>
              <Link to="">Возврат</Link>
            </Styled.TermsItem>
          </Styled.TermsOfPaymant>
          <Styled.CardsPay>
            <Styled.CardPay src="/redPay.png" />
            <Styled.CardPay src="/logo-visa.png" />
            <Styled.CardPay src="/logo-mastercard.png" />
            <Styled.CardPay src="/logo-mir.png" />
          </Styled.CardsPay>
        </Styled.WrapperPay>
        <Styled.Container>
          <Styled.LeftContainer>
            <Styled.Title>Контакты</Styled.Title>
            <Styled.PhoneContainer>
              <Styled.ConnectWrapper>
                <Styled.IconsPhone src={Phone} />
                <Styled.NumberContainer>
                  <Styled.Number>+7 (495) 918-98-07</Styled.Number>
                  <Styled.Number>+7 (967) 161-04-44</Styled.Number>
                </Styled.NumberContainer>
              </Styled.ConnectWrapper>
              <Styled.SocilaContainer>
                <a href="https://t.me/academ_francuz">
                  <Styled.ImageSocial src={Telegram} />
                </a>
                <Styled.ImageSocial src={Watsapp} />
              </Styled.SocilaContainer>
            </Styled.PhoneContainer>
            <Styled.MailContainer>
              <Styled.SvgMail src={Mail} alt="email frantsuz" />
              <Styled.TextEmail>academy@frantsuz.ru</Styled.TextEmail>
            </Styled.MailContainer>
            <Styled.ContainerFooterSmall>
              <Styled.GeoContainerLocal>
                <Styled.SvgMaps src={Geo} alt="location frantsuz" />
                <Styled.TextCity>
                  г. Москва ул. Сталеваров, 14к1
                </Styled.TextCity>
              </Styled.GeoContainerLocal>
              <Styled.GeoName>
                Развлекательный комплекс “Француз”
              </Styled.GeoName>

              <Styled.SvgContainer>
                <Styled.SocialWebContainer>
                  <a href="https://vk.com/acad_fr">
                    <Styled.SvgSocial src={Vk} alt="vk" />
                  </a>

                  <Styled.SvgSocial src={Tictok} alt="tictok" />
                  <Styled.SvgSocial src={yar} alt="yar" />
                  <Styled.SvgSocial src={rutube} alt="rutube" />
                </Styled.SocialWebContainer>
              </Styled.SvgContainer>
            </Styled.ContainerFooterSmall>
          </Styled.LeftContainer>
          <Styled.RightContainer>
            <Styled.Title>Наши проекты</Styled.Title>
            <Styled.ContainerMyProject>
              <a href="https://corp-pitanie.tyteda.ru/">
                <Styled.LogoImage src={tyteda} />
              </a>
              <a href="https://frantsuz-club.ru/">
                <Styled.LogoImage src={fransyz} />
              </a>
              <a href="">
                <Styled.LogoImage src={shashlandia} />
              </a>
              <a>
                <Styled.LogoImage src={firma} />
              </a>
              <a href="https://reiting.moscow/">
                <Styled.LogoImage src={kadr} />
              </a>
              <a href="https://wetop.ru/">
                <Styled.LogoImage src={wetop} />
              </a>
              <a href="https://dostavka-pominok.ru/">
                <Styled.LogoImage src={pominko} />
              </a>
              <a href="https://comicadze.ru/">
                <Styled.LogoImage src={comicadze} />
              </a>
              <a href="https://tyteda.ru/">
                <Styled.LogoImage src={tytedatwo} />
              </a>
              <a href="https://dali-khinkali.ru/">
                <Styled.LogoImage src="/dali.png" />
              </a>
              <a href="https://poyuvsegda.ru/">
                <Styled.LogoImage src="/karaoke.png" />
              </a>
            </Styled.ContainerMyProject>
          </Styled.RightContainer>
        </Styled.Container>
      </Styled.FooterContainer>
      <Styled.Hr />
      <Styled.MiniFooterContainer>
        <Styled.InnContainer>
          <p>ИП Авалян. В .Г</p>
          <p>ИНН: 502807103555</p>
        </Styled.InnContainer>
        <Styled.TwoContainerFooter>
          <Styled.AnotherDocumentContainer>
            <Styled.DocText>©Все права защищены</Styled.DocText>
            <Styled.DocText>Политика конфиденциальности</Styled.DocText>
            <Styled.DocText>Не является публичной офертой</Styled.DocText>
          </Styled.AnotherDocumentContainer>
          <Styled.DoItTitle>Сделано WeTop digital agency 2025</Styled.DoItTitle>
        </Styled.TwoContainerFooter>
      </Styled.MiniFooterContainer>
    </Styled.FooterGlobalContainer>
  );
};
