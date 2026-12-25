import { useGoogleLogin } from "@react-oauth/google";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { setUser } from "../../redux/slices/authSlice";

import logo from "../../assets/logo.png";
import { FcGoogle } from "react-icons/fc";

import { toast } from "react-toastify";

import AuthBackground from "../../components/AuthBackground/AuthBackground";
import LanguageSwitcher from "../../components/LanguageSwitcher/LanguageSwitcher";

import {
  AuthWrapper,
  AuthHeader,
  Brand,
  AuthContent,
  BrandSection,
  AuthCard,
  AuthText,
  GoogleButton,
  AuthForm,
  Field,
  Input,
  ButtonGroup,
  SubmitButton,
  SwitchButton,
  ErrorMessage,
} from "./AuthPage.styled.js";

function AuthPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = {};

    if (isRegister && !name.trim()) {
      newErrors.name = "це обов'язкове поле";
    }

    if (!email.trim()) {
      newErrors.email = "це обов'язкове поле";
    }

    if (!password.trim()) {
      newErrors.password = "це обов'язкове поле";
    } else if (password.length < 6) {
      newErrors.password = "пароль має містити щонайменше 6 символів";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const users = JSON.parse(localStorage.getItem("investiq-users")) || [];

    if (isRegister) {
      const existingUser = users.find((user) => user.email === email);

      if (existingUser) {
        setErrors({
          email: "користувач із такою поштою вже зареєстрований",
        });
        return;
      }

      const newUser = {
        name: name.trim(),
        email,
        password,
      };

      users.push(newUser);

      localStorage.setItem("investiq-users", JSON.stringify(users));

      const currentUser = {
        name: newUser.name,
        email: newUser.email,
      };

      localStorage.setItem(
        "investiq-current-user",
        JSON.stringify(currentUser),
      );

      dispatch(setUser(currentUser));

      toast.success("Реєстрація пройшла успішно!");
    } else {
      const existingUser = users.find(
        (user) => user.email === email && user.password === password,
      );

      if (!existingUser) {
        setErrors({
          password: "неправильна електронна пошта або пароль",
        });
        return;
      }

      const currentUser = {
        name: existingUser.name,
        email: existingUser.email,
      };

      localStorage.setItem(
        "investiq-current-user",
        JSON.stringify(currentUser),
      );

      dispatch(setUser(currentUser));
    }

    navigate("/home");
  };

  const handleSwitch = () => {
    setIsRegister((prev) => !prev);
    setErrors({});
  };

  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const response = await fetch(
          "https://www.googleapis.com/oauth2/v3/userinfo",
          {
            headers: {
              Authorization: `Bearer ${tokenResponse.access_token}`,
            },
          },
        );

        if (!response.ok) {
          throw new Error("Не вдалося отримати дані користувача");
        }

        const decoded = await response.json();

        const user = {
          id: decoded.sub,
          name: decoded.name,
          email: decoded.email,
          picture: decoded.picture,
          isLoggedIn: true,
        };

        localStorage.setItem("investiq-current-user", JSON.stringify(user));

        dispatch(setUser(user));

        toast.success("Авторизація через Google успішна!");

        navigate("/home");
      } catch (error) {
        console.error("Google authorization error:", error);
        toast.error("Помилка авторизації через Google");
      }
    },

    onError: () => {
      toast.error("Не вдалося увійти через Google");
    },
  });

  return (
    <AuthWrapper>
      <AuthHeader>
        <Brand>
          <img src={logo} alt="InvestIQ logo" />
          <span>INVESTIQ</span>
        </Brand>

        <LanguageSwitcher />
      </AuthHeader>

      <AuthContent>
        <AuthBackground />

        <BrandSection>
          <h1>InvestIQ</h1>
          <p>SMART FINANCE</p>
        </BrandSection>

        <AuthCard>
          <AuthText className="google-text">
            Ви можете авторизуватися за допомогою акаунта Google
          </AuthText>

          <GoogleButton type="button" onClick={() => handleGoogleLogin()}>
            <FcGoogle size={18} />
            <span>Google</span>
          </GoogleButton>

          <AuthText>
            Або увійти за допомогою ел. пошти та паролю після реєстрації
          </AuthText>

          <AuthForm onSubmit={handleSubmit}>
            {isRegister && (
              <Field>
                Ім'я:
                <Input
                  type="text"
                  placeholder="Ваше ім'я"
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    setErrors((prev) => ({ ...prev, name: "" }));
                  }}
                />
                {errors.name && <ErrorMessage>{errors.name}</ErrorMessage>}
              </Field>
            )}

            <Field>
              Електронна пошта:
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setErrors((prev) => ({ ...prev, email: "" }));
                }}
              />
              {errors.email && <ErrorMessage>{errors.email}</ErrorMessage>}
            </Field>

            <Field>
              Пароль:
              <Input
                type="password"
                placeholder="Ваш пароль"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setErrors((prev) => ({ ...prev, password: "" }));
                }}
              />
              {errors.password && (
                <ErrorMessage>{errors.password}</ErrorMessage>
              )}
            </Field>

            <ButtonGroup>
              <SubmitButton type="submit">
                {isRegister ? "Реєстрація" : "Увійти"}
              </SubmitButton>

              <SwitchButton type="button" onClick={handleSwitch}>
                {isRegister ? "Увійти" : "Реєстрація"}
              </SwitchButton>
            </ButtonGroup>
          </AuthForm>
        </AuthCard>
      </AuthContent>
    </AuthWrapper>
  );
}

export default AuthPage;
