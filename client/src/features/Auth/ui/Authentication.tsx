import { useEffect, useRef, useState } from 'react';
import {
  LoginContainer,
  ButtonAnt,
  NotAccount,
  BtnSignUp,
  BtnBox,
  ErrorLoginText,
  BtnForgotPassword,
} from './Authentication.styled';
import { Login } from './Login';
import { SignUp } from './SignUp';
import { Recovery } from './Recovery';
import { NewPasswordRecovery } from './NewPasswordRecovery';
import { OTPInput } from './CodInput';
import { useUserStore } from '@/entities/User/model';


export const Authentication = () => {
  const formRef = useRef<{ submitForm: () => void } | null>(null);
  const userEmail = useUserStore((state) => state.userEmail);
  const setVisibleModalLogin=useUserStore((state)=>state.setVisibleModalLogin)
  const [visibleForm, setVisibleForm] = useState<
    | 'Вход'
    | 'Регистрация'
    | 'Почта для восстановления'
    | 'Новый пароль'
    | 'Код подтверждения'
  >('Вход');

  const [buttonState, setButtonState] = useState<
    | 'Войти'
    | 'Зарегистрироваться!'
    | 'Изменить пароль'
    | 'Восстановить'
    | 'Отправить код'
  >('Войти');

  const [error, setError] = useState(false);
  console.log(error)

  
  const handleSubmit = () => {
    if (formRef.current) {
      formRef.current.submitForm();
    }
  };

  const handleChangeLogin = () => {
    setVisibleForm('Вход');
    setButtonState('Войти');
  };

  const handleChangeRegister = () => {
    setVisibleForm('Регистрация');
    setButtonState('Зарегистрироваться!');
  };

  const handleForgotPassword = () => {
    setVisibleForm('Почта для восстановления');
    setButtonState('Восстановить');
  };

  const handleSuccessSignUp = () => {
    setVisibleForm('Код подтверждения');
    setButtonState('Отправить код');
  };

  useEffect(() => {
    const token = localStorage.getItem("reset-token");
    
    if (token) {
      setVisibleForm("Новый пароль");
      setButtonState("Изменить пароль");
    }
},[])
  return (
    <LoginContainer>
      {visibleForm === 'Вход' && <Login errorSet={setError} ref={formRef} />}

      {visibleForm === 'Регистрация' && (
        <SignUp onSuccessSignUp={handleSuccessSignUp} ref={formRef} />
      )}

      {visibleForm === 'Почта для восстановления' && <Recovery ref={formRef} />}

      {visibleForm === 'Новый пароль' && <NewPasswordRecovery ref={formRef} />}

      {visibleForm === 'Код подтверждения' && userEmail && (
        <OTPInput formChange={setVisibleForm} btnChange={setButtonState} ref={formRef} />
      )}

      <BtnBox>
        {error === false && visibleForm === 'Вход' && (
          <>
            <NotAccount>Еще нет аккаунта?</NotAccount>
            <BtnSignUp onClick={handleChangeRegister}>
              Зарегистрируйтесь
            </BtnSignUp>
          </>
        )}
        {visibleForm === 'Регистрация' && (
          <>
            <NotAccount>Есть аккаунт?</NotAccount>
            <BtnSignUp onClick={handleChangeLogin}>Войти</BtnSignUp>
          </>
        )}
      </BtnBox>

      {error && visibleForm === 'Вход' && (
        <BtnBox>
          <ErrorLoginText>Неверный логин или пароль</ErrorLoginText>
          <BtnForgotPassword onClick={handleForgotPassword}>
            Забыли пароль?
          </BtnForgotPassword>
        </BtnBox>
      )}

      <ButtonAnt onClick={handleSubmit}>{buttonState}</ButtonAnt>
    </LoginContainer>
  );
};
