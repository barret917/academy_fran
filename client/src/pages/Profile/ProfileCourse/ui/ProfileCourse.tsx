import { useEffect, useState } from "react";
import { Title, Container } from "./ProfileCourse.styled";
import axios from "axios";
import { useUserStore } from "@/entities/User/model";
import CourseDetails from "./CourseDetails";
const BACKEND_LINK = import.meta.env.VITE_API_URL;

export const MyCourses = () => {
  const [courses, setCourses] = useState<any[]>([]);
  const user = useUserStore((state) => state.user);

  useEffect(() => {
    const fetchUserCourses = async () => {
      if (!user?.id) return;

      try {
        const response = await axios.get(
          `${BACKEND_LINK}/api/enrollments?userId=${user.id}`
        );
        setCourses(response.data);
        console.log(response.data);
      } catch (error) {
        console.error("Ошибка при загрузке курсов:", error);
      }
    };
    fetchUserCourses();
  }, [user?.id]);

  if (!courses.length) {
    return (
      <Container>
        <Title>МОИ КУРСЫ</Title>
        <p>У вас пока нет активных курсов</p>
      </Container>
    );
  }

  return (
    <Container>
      <Title>МОЙ КУРС</Title>

      {courses.map((course) => (
        <CourseDetails key={course.id} course={course} />
      ))}
    </Container>
  );
};
