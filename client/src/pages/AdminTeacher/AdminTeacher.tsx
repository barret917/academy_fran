import {
  ProfileBlockMenu,
  ProfileContainer,
  ProfileDescription,
  ProfileMenuContainer,
  ProfileTitle,
} from "./AdminTeacher.styled";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useUserStore } from "@/entities/User/model";

const AdminTeacher = () => {
  const { user } = useUserStore();
  const { userId } = useParams();
  return (
    <ProfileContainer>
      <ProfileTitle>Личный кабинет учителя</ProfileTitle>
      <ProfileDescription>{`Здравствуйте, ${user.firstName} ${user.lastName}`}</ProfileDescription>

      <ProfileMenuContainer>
        <ProfileBlockMenu>
          <Link to={`/teacher/${userId}/info`}>Личные данные</Link>
        </ProfileBlockMenu>

        <ProfileBlockMenu>
          <Link to={`/teacher/${userId}/applications`}>Заявки</Link>
        </ProfileBlockMenu>
        <ProfileBlockMenu>
          <Link to={`/teacher/${userId}/journal`}>Журнал</Link>
        </ProfileBlockMenu>
      </ProfileMenuContainer>
    </ProfileContainer>
  );
};

export default AdminTeacher;
