
import {
  ButtonProposal,
  ContainerProposal,
  ProfileBlockMenu,
  ProfileContainer,
  ProfileDescription,
  ProfileMenuContainer,
  ProfileTitle,
  TitleProposal,
} from "./Profile.styled";
import { Link, Outlet } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useUserStore } from "@/entities/User/model";

const Profile = () => {
  const { user } = useUserStore();
  const { userId } = useParams();
  return (
    <ProfileContainer>
      <ProfileTitle>Личный кабинет</ProfileTitle>
      <ProfileDescription>{`Здравствуйте, ${user.firstName} ${user.lastName}`}</ProfileDescription>

      <ProfileMenuContainer>
        <ProfileBlockMenu>
          <Link to={`/profile/${userId}/info`}>Личные данные</Link>
        </ProfileBlockMenu>

        <ProfileBlockMenu>
          <Link to={`/profile/${userId}/course`}>Мои курсы</Link>
        </ProfileBlockMenu>
        <ProfileBlockMenu>
          <Link to={`/profile/${userId}/history`}>История</Link>
        </ProfileBlockMenu>
        <ProfileBlockMenu>
          <Link to={`/profile/${userId}/certificates`}>Сертификаты</Link>
        </ProfileBlockMenu>
        <Outlet />
      </ProfileMenuContainer>
      <ContainerProposal>
        <TitleProposal>
          У вас есть одно бесплатное пробное занятие{" "}
        </TitleProposal>
        <ButtonProposal>
          <Link to={"/discipline"}>Использовать</Link>
        </ButtonProposal>
      </ContainerProposal>
    </ProfileContainer>
  );
};

export default Profile;
