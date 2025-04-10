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

const BACKEND_LINK = import.meta.env.VITE_API_IMAGE_URL;

export const ImageProfile: React.FC<any> = ({ teacher }: any) => {
  return (
    <PhotoWrapper>
      <Image src={`https://89.108.70.233:3001${teacher.photo}`} />
    </PhotoWrapper>
  );
};
