import { CourseCard } from './CourseCard';
import { CardsActions } from '@/shared/ui/GridCardActions';
import { Cont, ContainerCarousel } from './Course.styled';
import { Galery } from '@/shared/ui/Galery';
import { HeroMini } from '@/shared/ui/Hero_mini';
import { CourcePrice } from './CoursePrice/ui/CoursePrice';
import { CarouselCustom } from '@/pages/ui/Carousel/ui/CarouselCustom';
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getDiscipline } from '@/shared/api/endpoints';

export const Course = () => {
  const [data, setData] = useState<any>({});
  const slug = useParams();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getDiscipline(slug.slug);
        setData(response);
        console.log(response);
      } catch (error) {
        console.error(error);
      }
    };
    slug && fetchData();
  }, [slug]);

  return (
    <Cont>
      <CourseCard items={data} />
      <CardsActions item={data} />
      <CourcePrice items={data} />
      <ContainerCarousel>
        <CarouselCustom />
      </ContainerCarousel>
      <HeroMini />
      <Galery item={data} />
    </Cont>
  );
};
