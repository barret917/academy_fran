import { useState, useEffect } from "react";
import {
  Button,
  CarouselContainer,
  Container,
  Image,
  Name,
  Role,
  Slide,
  SlideWrapper,
} from "./Carousel.styled";
import { Link } from "react-router-dom";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import image from "@assets/carouselImage.png";
import { getAllDisciplines, getAllTeachers } from "@/shared/api/endpoints";

export const CarouselCustom = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(5);
  const [teachers, setTeachers] = useState<any>([]);
  const [disciplines, setDisciplines] = useState<any>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const BACKEND_LINK = import.meta.env.VITE_API_IMAGE_URL;

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const response = await getAllTeachers();
        setTeachers(response);
        setLoading(false);
      } catch (err) {
        setError("Ошибка при загрузке данных преподавателей");
        setLoading(false);
        console.error("Error fetching teachers:", err);
      }
    };

    fetchTeachers();

    const fetchDisciplines = async () => {
      const responseDisciplines = await getAllDisciplines();
      setDisciplines(responseDisciplines);
    };
    fetchDisciplines();
  }, []);

  const disciplinesMap = (disciplineId: number) => {
    if (!disciplineId) return "Дисциплина не указана";
    const found = disciplines.find((d: any) => d.id === disciplineId);
    return found?.name || "Дисциплина не найдена";
  };
  const updateVisibleCount = () => {
    const width = window.innerWidth;
    if (width >= 1920) setVisibleCount(5);
    else if (width >= 1440) setVisibleCount(3);
    else if (width >= 1024) setVisibleCount(3);
    else setVisibleCount(1);
  };

  useEffect(() => {
    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const nextSlide = () => {
    if (teachers.length > 0) {
      setCurrentIndex((prev) => (prev + 1) % teachers.length);
    }
  };

  const prevSlide = () => {
    if (teachers.length > 0) {
      setCurrentIndex((prev) => (prev - 1 + teachers.length) % teachers.length);
    }
  };

  const getVisibleSlides = () => {
    if (teachers.length === 0) return [];

    const slides = [];
    const offset = Math.floor(visibleCount / 2);

    for (let i = -offset; i <= offset; i++) {
      const index = (currentIndex + i + teachers.length) % teachers.length;
      slides.push({
        ...teachers[index],
        isCurrent: i === 0,
      });
    }

    return slides;
  };

  if (loading) {
    return <div>Загрузка данных преподавателей...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  if (teachers.length === 0) {
    return <div>Нет данных о преподавателях</div>;
  }

  return (
    <Container id="teachers">
      <h2
        className="title"
        style={{ fontSize: "35px", marginBottom: "15px", textAlign: "center" }}
      >
        НАШИ ПРЕПОДАВАТЕЛИ
      </h2>
      <CarouselContainer>
        <Button className="prev" onClick={prevSlide}>
          <IoIosArrowBack color="black" />
        </Button>
        <SlideWrapper>
          {getVisibleSlides().map((slide: any, index) => (
            <Slide key={`${slide.id}-${index}`} isCurrent={slide.isCurrent}>
              <div className="card-content">
                <Link
                  to={`/teachers/${slide.id}`}
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  <Image
                    src={`https://89.108.70.233:3001${slide.photo}`}
                    alt={slide.name}
                  />
                  <Name>{slide.name}</Name>
                  <Role>
                    {disciplinesMap(slide.disciplineId || slide.discipline_id)}
                  </Role>
                </Link>
              </div>
            </Slide>
          ))}
        </SlideWrapper>
        <Button className="next" onClick={nextSlide}>
          <IoIosArrowForward color="black" />
        </Button>
      </CarouselContainer>
    </Container>
  );
};
