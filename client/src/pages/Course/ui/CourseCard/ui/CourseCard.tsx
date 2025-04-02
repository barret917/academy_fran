import { useUserStore } from "@/entities/User/model";
import {
  Image,
  WrapperImage,
  WrapperTitle,
  Container,
  Title,
  MiniTitle,
  WrapperDescription,
  Description,
  Button,
  WrapperDescriptionPhone,
} from "./CourseCard.styled";
import { useWindowSize } from "react-use";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export const CourseCard = ({ items }: any) => {
  const [data, setData] = useState<any>({});
  const { width } = useWindowSize();
  const token = useUserStore((state) => state.accessToken);
  const { setVisibleModalLogin } = useUserStore();
  const navigate = useNavigate();

  const handleButtonClick = () => {
    if (!token) {
      setVisibleModalLogin(true);
    } else {
      navigate("/discipline", { replace: true });
    }
  };
  useEffect(() => {
    setData(items);
  }, [items]);
  return (
    <>
      <Container>
        <WrapperImage>
          <Image src={data.mainImage} />
        </WrapperImage>
        <WrapperTitle>
          <Title>{data.name}</Title>
          <MiniTitle>{`продолжительность: ${data.duration}`}</MiniTitle>
        </WrapperTitle>
        {width > 1024 || width < 425 ? ( // Условный рендеринг для ширины больше 1024
          <>
            <WrapperDescription>
              <Description>{data.description}</Description>
            </WrapperDescription>
            {token != null ? (
              <Link to={`/discipline`}>
                <Button>ЗАПИСАТЬСЯ НА КУРС</Button>
              </Link>
            ) : (
              <Button onClick={handleButtonClick}>ЗАПИСАТЬСЯ НА КУРС</Button>
            )}
          </>
        ) : (
          <>
            {token != null ? (
              <Link to={`/discipline`}>
                <Button>ЗАПИСАТЬСЯ НА КУРС</Button>
              </Link>
            ) : (
              <Button onClick={handleButtonClick}>ЗАПИСАТЬСЯ НА КУРС</Button>
            )}
          </>
        )}
      </Container>
      {width > 1024 || width < 425 ? (
        <></>
      ) : (
        <>
          <WrapperDescriptionPhone>
            <Description>{data.descriptions}</Description>
          </WrapperDescriptionPhone>
        </>
      )}
    </>
  );
};
