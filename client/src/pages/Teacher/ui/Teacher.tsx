import { useState, useEffect } from "react";
import { ListMerits } from "./TeacherCard/ListMerits";
import { Description } from "./TeacherCard/Description";
import { ImageProfile } from "./TeacherCard/ImageProfile";
import { ContainerCardTeacher, WrapperWidth, Button } from "./Teacher.style";
import { CardsActions } from "@/shared/ui/GridCardActions";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { useUserStore } from "@/entities/User/model";
import { TeacherActions } from "./TeachersActions/TeacherActions";

interface Discipline {
  id: number;
  name: string;
  description: string;
  mainImage: string;
  duration: string;
  priceCourse: number;
  priceGroup: number;
  priceIndividual: number;
  benefits: string[];
  images: string[];
  created_at: string;
  updated_at: string;
}

interface Enrollment {
  id: number;
  disciplineId: number;
  disciplineTitle: string;
  classType: string;
  lessonsCount: number;
  peopleCount: number[];
  startDate: string;
  startTime: string;
  status: string;
  created_at: string;
  updated_at: string;
  student?: {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    role: string;
  };
}

interface Notification {
  id: number;
  teacherId: number;
  userId: number | null;
  enrollmentId: number;
  isRead: boolean;
}

interface Teacher {
  id: number;
  userId: number;
  user_id: number;
  name: string;
  email: string;
  phone: string;
  photo: string;
  description: string;
  achievements: string[];
  discipline: Discipline;
  disciplineId: number;
  discipline_id: number;
  enrollments: Enrollment[];
  notifications: Notification[];
  students: any[];
  created_at: string;
  updated_at: string;
}

interface CourseCardProps {
  id: number;
  name: string;
  duration: string;
  description: string;
  mainImage: string;
  benefits?: string[];
  priceCourse?: number;
  priceGroup?: number;
  priceIndividual?: number;
  teacher?: Teacher;
}

export const TeacherProfile = () => {
  const { id } = useParams<{ id: string }>();
  const [teacher, setTeacher] = useState<Teacher | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const token = useUserStore((state) => state.accessToken);
  const { setVisibleModalLogin } = useUserStore();
  const BACKEND_LINK = import.meta.env.VITE_API_URL;

  console.log(teacher?.discipline.benefits);

  const handleButtonClick = () => {
    if (!token) {
      setVisibleModalLogin(true);
    }
  };

  useEffect(() => {
    const fetchTeacher = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${BACKEND_LINK}/api/teachers/${id}`);

        setTeacher(response.data);
        setLoading(false);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Ошибка при загрузке данных"
        );
        setLoading(false);
        console.error("Error fetching teacher:", err);
      }
    };

    if (id) {
      fetchTeacher();
    } else {
      setError("ID преподавателя не указан");
      setLoading(false);
    }
  }, [id, setTeacher]);

  if (loading) {
    return <div>Загрузка данных преподавателя...</div>;
  }

  if (error) {
    return <div>Ошибка: {error}</div>;
  }

  if (!teacher) {
    return <div>Преподаватель не найден</div>;
  }

  return (
    <WrapperWidth id="teachers">
      <ContainerCardTeacher>
        <ListMerits teacher={teacher} />
        <ImageProfile teacher={teacher} />
        <Description teacher={teacher} />
      </ContainerCardTeacher>
      <TeacherActions teacher={teacher?.discipline.benefits} />
      {token != null ? (
        <Link to={`discipline`}>
          <Button>ЗАПИСАТЬСЯ НА КУРС</Button>
        </Link>
      ) : (
        <Button onClick={handleButtonClick}>ЗАПИСАТЬСЯ НА КУРС</Button>
      )}{" "}
    </WrapperWidth>
  );
};
