// Galery.tsx
import {
  GaleryContainer,
  TitleGalery,
  BlockCarousel,
  SlideContainer,
  Image,
} from "./Galery.styled";
import Images from "@assets/exampleCarousel.png";
import Roza from "@assets/roza.jpg";

export const Galery = ({item}:any) => {
  return (
    <GaleryContainer>
      <TitleGalery>Галерея</TitleGalery>
      <BlockCarousel autoplay arrows infinite draggable dots slidesToShow={1}>
        {item?.images?.map((el: string | undefined,idx:number) => (
          <SlideContainer key={idx}>
            <Image src={el} alt="" />
          </SlideContainer>
        ))}
      </BlockCarousel>
    </GaleryContainer>
  );
};
