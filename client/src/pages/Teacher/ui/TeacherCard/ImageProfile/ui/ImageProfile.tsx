import { Image, PhotoWrapper } from "./ImageProfile.styled";
import TeacherImage from "@assets/teacherImage.png";

interface ListMeritsProps {
  items: {
    id: number;
    merit: string[];
    name: string;
    descriptions: string;
    title: string;
    action: string[];
  }[];
}

export const ImageProfile: React.FC<any> = ({ teacher }: any) => {
  return (
    <PhotoWrapper>
      <Image src={`${import.meta.env.VITE_API_URL}${teacher.photo}`} />
    </PhotoWrapper>
  );
};
