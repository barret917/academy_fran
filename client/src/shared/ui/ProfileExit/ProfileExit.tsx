import { BiExit } from "react-icons/bi";
import { ProfileExit } from "./ProfileExit.styled";
import { useUserStore } from "@/entities/User/model";
import { useNavigate } from "react-router-dom";

const ProfileExitComponents = () => {
  const clearProfile = useUserStore((state) => state.logout);
  const navigate = useNavigate();
  const handleExitProfile = () => {
    clearProfile();
    navigate("/");
  };
  return (
    <ProfileExit onClick={handleExitProfile}>
      <BiExit />
      выйти
    </ProfileExit>
  );
};

export default ProfileExitComponents;
