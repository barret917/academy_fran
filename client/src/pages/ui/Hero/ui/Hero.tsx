import { Link } from "react-router-dom";
import {
  Button,
  Container,
  Desctiption,
  HeroContainer,
  Title,
  MovingLine,
} from "./Hero.styled";
import { useUserStore } from "@/entities/User/model";

export const Hero = () => {
  const token = useUserStore((state) => state.accessToken);

  const { setVisibleModalLogin } = useUserStore();

  const handleButtonClick = () => {
    if (!token) {
      setVisibleModalLogin(true);
    }
  };

  return (
    <HeroContainer>
      <MovingLine $width={100} $color="red" $duration={3} $top={10} />
      <MovingLine $width={150} $color="blue" $duration={3.5} $top={20} />
      <MovingLine $width={200} $color="green" $duration={4} $top={30} />
      <MovingLine $width={180} $color="yellow" $duration={4.5} $top={40} />
      <MovingLine $width={120} $color="orange" $duration={5} $top={50} />
      <MovingLine $width={220} $color="purple" $duration={5.5} $top={60} />
      <MovingLine $width={160} $color="cyan" $duration={6} $top={70} />
      <MovingLine $width={130} $color="magenta" $duration={6.5} $top={80} />
      <MovingLine $width={140} $color="white" $duration={7} $top={90} />
      <MovingLine $width={170} $color="lime" $duration={7.5} $top={95} />
      <Container>
        <Title>Академия «француз»</Title>
        <Desctiption>
          Курсы, разработанные с учетом потребностей в реальности 21-го века
        </Desctiption>
        {token != null ? (
          <Link to={`discipline`}>
            <Button></Button>
          </Link>
        ) : (
          <Button onClick={handleButtonClick}></Button>
        )}
      </Container>
    </HeroContainer>
  );
};
