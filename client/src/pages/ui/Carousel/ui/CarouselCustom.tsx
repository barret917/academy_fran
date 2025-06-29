import { useState, useEffect, useCallback } from "react";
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
import { getAllDisciplines, getAllTeachers } from "@/shared/api/endpoints";

interface Teacher {
  id: number;
  name: string;
  photo: string;
  disciplineId?: number;
  discipline_id?: number;
}

interface Discipline {
  id: number;
  name: string;
}

export const CarouselCustom = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(5);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [disciplines, setDisciplines] = useState<Discipline[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Безопасная функция для получения названия дисциплины
  const disciplinesMap = useCallback((disciplineId: number | undefined): string => {
    if (!disciplineId || !Array.isArray(disciplines) || disciplines.length === 0) {
      return "Дисциплина не указана";
    }
    
    try {
      const found = disciplines.find((d: Discipline) => d?.id === disciplineId);
      return found?.name || "Дисциплина не найдена";
    } catch (err) {
      console.error("Error in disciplinesMap:", err);
      return "Дисциплина не указана";
    }
  }, [disciplines]);

  // Объединенная загрузка данных с улучшенной обработкой ошибок
  useEffect(() => {
    let isMounted = true; // Защита от race conditions

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Параллельная загрузка данных
        const [teachersResponse, disciplinesResponse] = await Promise.allSettled([
          getAllTeachers(),
          getAllDisciplines()
        ]);

        if (!isMounted) return; // Компонент размонтирован

        // Обработка результатов загрузки преподавателей
        if (teachersResponse.status === 'fulfilled') {
          const teachersData = Array.isArray(teachersResponse.value) ? teachersResponse.value : [];
          setTeachers(teachersData);
        } else {
          console.error("Error fetching teachers:", teachersResponse.reason);
          setError("Ошибка при загрузке данных преподавателей");
        }

        // Обработка результатов загрузки дисциплин
        if (disciplinesResponse.status === 'fulfilled') {
          const disciplinesData = Array.isArray(disciplinesResponse.value) ? disciplinesResponse.value : [];
          setDisciplines(disciplinesData);
        } else {
          console.error("Error fetching disciplines:", disciplinesResponse.reason);
          // Не устанавливаем ошибку для дисциплин, так как это не критично
        }

      } catch (err) {
        console.error("Unexpected error in fetchData:", err);
        if (isMounted) {
          setError("Произошла непредвиденная ошибка при загрузке данных");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    // Cleanup функция
    return () => {
      isMounted = false;
    };
  }, []);

  // Безопасное обновление количества видимых элементов
  const updateVisibleCount = useCallback(() => {
    try {
      const width = window.innerWidth;
      if (width >= 1920) setVisibleCount(5);
      else if (width >= 1440) setVisibleCount(3);
      else if (width >= 1024) setVisibleCount(3);
      else setVisibleCount(1);
    } catch (err) {
      console.error("Error updating visible count:", err);
      setVisibleCount(1); // Fallback значение
    }
  }, []);

  useEffect(() => {
    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, [updateVisibleCount]);

  // Безопасные функции навигации
  const nextSlide = useCallback(() => {
    try {
      if (Array.isArray(teachers) && teachers.length > 0) {
        setCurrentIndex((prev) => (prev + 1) % teachers.length);
      }
    } catch (err) {
      console.error("Error in nextSlide:", err);
    }
  }, [teachers]);

  const prevSlide = useCallback(() => {
    try {
      if (Array.isArray(teachers) && teachers.length > 0) {
        setCurrentIndex((prev) => (prev - 1 + teachers.length) % teachers.length);
      }
    } catch (err) {
      console.error("Error in prevSlide:", err);
    }
  }, [teachers]);

  // Безопасное получение видимых слайдов
  const getVisibleSlides = useCallback(() => {
    try {
      if (!Array.isArray(teachers) || teachers.length === 0) return [];

      const slides = [];
      const offset = Math.floor(visibleCount / 2);

      for (let i = -offset; i <= offset; i++) {
        const index = (currentIndex + i + teachers.length) % teachers.length;
        const teacher = teachers[index];
        
        if (teacher) {
          slides.push({
            ...teacher,
            isCurrent: i === 0,
          });
        }
      }

      return slides;
    } catch (err) {
      console.error("Error in getVisibleSlides:", err);
      return [];
    }
  }, [teachers, currentIndex, visibleCount]);

  // Безопасная функция для обработки ошибок изображений
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    try {
      const img = e.target as HTMLImageElement;
      img.src = '/public/teacherImage.png'; // Fallback изображение
    } catch (err) {
      console.error("Error handling image error:", err);
    }
  };

  if (loading) {
    return <div>Загрузка данных преподавателей...</div>;
  }

  if (error) {
    return <div style={{ color: 'red', textAlign: 'center', padding: '20px' }}>{error}</div>;
  }

  if (!Array.isArray(teachers) || teachers.length === 0) {
    return <div style={{ textAlign: 'center', padding: '20px' }}>Нет данных о преподавателях</div>;
  }

  const visibleSlides = getVisibleSlides();

  return (
    <Container id="teachers">
      <h2
        className="title"
        style={{ fontSize: "35px", marginBottom: "15px", textAlign: "center" }}
      >
        НАШИ ПРЕПОДАВАТЕЛИ
      </h2>
      <CarouselContainer>
        <Button className="prev" onClick={prevSlide} disabled={teachers.length <= 1}>
          <IoIosArrowBack color="black" />
        </Button>
        <SlideWrapper>
          {visibleSlides.map((slide, index) => {
            // Безопасная проверка данных слайда
            const slideId = slide?.id || index;
            const slideName = slide?.name || "Имя не указано";
            const slidePhoto = slide?.photo || "";
            const disciplineId = slide?.disciplineId || slide?.discipline_id;

            return (
              <Slide key={`teacher-${slideId}-${index}`} isCurrent={slide?.isCurrent || false}>
                <div className="card-content">
                  <Link
                    to={`/teachers/${slideId}`}
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <Image
                      src={slidePhoto ? `https://frantsuz.ru${slidePhoto}` : '/public/teacherImage.png'}
                      alt={slideName}
                      onError={handleImageError}
                      loading="lazy"
                    />
                    <Name>{slideName}</Name>
                    <Role>
                      {disciplinesMap(disciplineId)}
                    </Role>
                  </Link>
                </div>
              </Slide>
            );
          })}
        </SlideWrapper>
        <Button className="next" onClick={nextSlide} disabled={teachers.length <= 1}>
          <IoIosArrowForward color="black" />
        </Button>
      </CarouselContainer>
    </Container>
  );
};
