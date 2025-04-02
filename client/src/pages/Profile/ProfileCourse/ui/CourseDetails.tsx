import { Progress } from "antd";
import {
  CourseCard,
  CourseTitle,
  ProgressContainer,
  ProgressText,
  Schedule,
} from "./ProfileCourse.styled";

const CourseDetails = ({ course }: { course: any }) => {
  const progress = Math.round(
    (course.peopleCount[0] / course.lessonsCount) * 100
  );

  return (
    <CourseCard>
      <CourseTitle>{course.discipline.name.toUpperCase()}</CourseTitle>
      <div>
        <p>Тип: {course.classType}</p>
        <p>
          Статус: {course.status === "accepted" ? "Активный" : "Неактивный"}
        </p>
      </div>
      <Schedule>
        Ближайшее занятие: {new Date(course.startDate).toLocaleDateString()} в{" "}
        {course.startTime}
      </Schedule>
      <ProgressContainer>
        <Progress percent={progress} showInfo={false} />
        <ProgressText>
          Пройдено {course.peopleCount[0]} из {course.lessonsCount} занятий (
          {progress}%)
        </ProgressText>
      </ProgressContainer>
      <div>
        <h4>Описание курса:</h4>
        <p>{course.discipline.description}</p>
      </div>
    </CourseCard>
  );
};

export default CourseDetails;
