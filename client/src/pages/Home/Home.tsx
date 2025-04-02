import { ResponsiveLayout } from './Home.styled';
import { DisciplinesGrid } from '../ui/Discipline';
import { FAQ } from '../ui/FAQ';
import { Galery } from '../../shared/ui/Galery';
import FormContact from '@/shared/ui/FormContact/ui/FormContact';
import { Hero } from '../ui/Hero';
import { About } from '../ui/About';
import { HeroMini } from '../../shared/ui/Hero_mini';
import {CarouselCustom} from '../ui/Carousel/ui/CarouselCustom';

export const Home = () => {
  return (
    <ResponsiveLayout>
      <Hero />
      <About />
      <DisciplinesGrid />
      <HeroMini />
      <FAQ />
      <CarouselCustom />
      {/* <Galery /> */}
      <FormContact />
    </ResponsiveLayout>
  );
};
