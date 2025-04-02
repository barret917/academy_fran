import { Link } from "react-router-dom";
import {
  MovingLine,
  OneLessonBlock,
  LessonTitle,
  OneLessonBlockText,
  LessonDescription,
  LessonButton,
} from "./HeroMini.styled";
import { useUserStore } from "@/entities/User/model";

export const HeroMini = () => {
  const token = useUserStore((state) => state.accessToken);
  const { setVisibleModalLogin } = useUserStore();

  const handleButtonClick = () => {
    if (!token) {
      setVisibleModalLogin(true);
    }
  };
  return (
    <OneLessonBlock>
      <MovingLine $top={25} $duration={3} $color="red" />
      <MovingLine $top={75} $duration={4} $color="blue" />
      <OneLessonBlockText>
        <LessonTitle>приходите на первое занятие</LessonTitle>
        <LessonDescription>бесплатно</LessonDescription>
      </OneLessonBlockText>
      {token != null ? (
        <LessonButton>
          <Link to={"/discipline"}>Записаться</Link>
        </LessonButton>
      ) : (
        <LessonButton onClick={handleButtonClick}>Записаться</LessonButton>
      )}
    </OneLessonBlock>
  );
};
