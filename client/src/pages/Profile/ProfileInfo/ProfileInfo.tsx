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
      form.resetFields();
    }
  };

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
              type="date"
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

      <RebasePassword>
        <TitlePassword>Изменение пароля</TitlePassword>
        <InputContainer>
          <Form.Item
            name="email"
            initialValue={user.email}
            style={{ display: "none" }}
          >
            <Input type="email" autoComplete="username" />
          </Form.Item>
          <Form.Item>
            <Input
              placeholder="Старый пароль"
              type="password"
              autoComplete="current-password"
            />
          </Form.Item>
          <Form.Item>
            <Input
              placeholder="Новый пароль"
              type="password"
              autoComplete="new-password"
            />
          </Form.Item>
          <Form.Item>
            <Input
              placeholder="Повторите новый пароль"
              type="password"
              autoComplete="new-password"
            />
          </Form.Item>
        </InputContainer>
      </RebasePassword>
    </ProfileInfoContainer>
  );
};

export default ProfileInfo;
