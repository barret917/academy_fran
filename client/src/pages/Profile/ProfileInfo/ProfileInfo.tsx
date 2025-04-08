import {
  AboutDescription,
  AboutTitle,
  AboutUsContainer,
  Input,
  InputContainer,
  ProfileInfoContainer,
  ProfileInfoProfileContainer,
  ProfileInfoProfileImage,
  ProfileInfoProfileTextContaienr,
  ProfileMail,
  ProfileName,
  ProfileTitle,
  RebasePassword,
  TitlePassword,
  Button,
} from "./ProfileInfo.styled";
import Icons from "@assets/icons/profileicons.svg";
import { useUserStore } from "@/entities/User/model";
import { Link, useParams } from "react-router-dom";
import ProfileExitComponents from "@/shared/ui/ProfileExit/ProfileExit";
import { Form, message } from "antd";
import RebasePasswordComponents from "./ui/RebasePasswordComponents";
import { useEffect } from "react";

const ProfileInfo = () => {
  const user = useUserStore((state) => state.user);
  const updateUser = useUserStore((state) => state.updateUser);
  const token = useUserStore((state) => state.accessToken);
  const [form] = Form.useForm();
  const { userId } = useParams();

  const handleSubmitData = async (values: any) => {
    console.log(values);
    const res = await updateUser(values, token);
    if (res) {
      message.success("Данные пользвователя успешно обновлены");
      
    }
  };
  console.log(user)

  useEffect(() => {
    form.setFieldsValue({
      firstName: user.firstName,
      lastName: user.lastName,
      birthDate: user.birthDate
        ? new Date(user.birthDate).toISOString().split('T')[0]
        : undefined,
      phone: user.phone,
    });
  }, [user]);


  return (
    <ProfileInfoContainer>
      <ProfileTitle>Личные данные</ProfileTitle>
      <ProfileInfoProfileContainer>
        <ProfileInfoProfileImage src={Icons} />
        <ProfileInfoProfileTextContaienr>
          <ProfileName>{`${user.lastName} ${user.firstName}`}</ProfileName>
          <ProfileMail>{user.email}</ProfileMail>
          <ProfileExitComponents />
          <p style={{ marginBottom: "15px" }}>
            <Link to={`/teacher/${user.id}`}>назад</Link>
          </p>
        </ProfileInfoProfileTextContaienr>
      </ProfileInfoProfileContainer>

      <AboutUsContainer>
        <div>
          <AboutTitle>О себе</AboutTitle>
          <AboutDescription>
            Вносите реальные данные, потому что они будут отображены в
            сертификате
          </AboutDescription>
        </div>
        <InputContainer form={form} id="user-data" onFinish={handleSubmitData}>
          <Form.Item name="firstName">
            <Input placeholder="Имя" type="text" autoComplete="given-name" />
          </Form.Item>
          <Form.Item name="lastName">
            <Input
              placeholder="Фамилия"
              type="text"
              autoComplete="family-name"
              
            />
          </Form.Item>
          <Form.Item name="birthDate">
            <Input
              placeholder="Дата рождения"
              autoComplete="bday"
              
            />
          </Form.Item>
          <Form.Item name="phone">
            <Input placeholder="Телефон" type="tel" autoComplete="tel" />
          </Form.Item>
        </InputContainer>
        <Button form="user-data" htmlType="submit">
          Сохранить изменения
        </Button>
      </AboutUsContainer>

     <RebasePasswordComponents/>
    </ProfileInfoContainer>
  );
};

export default ProfileInfo;
