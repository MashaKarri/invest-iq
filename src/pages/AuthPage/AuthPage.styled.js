import styled from "styled-components";

export const AuthWrapper = styled.div`
  min-height: 100vh;
  font-family: "Roboto", sans-serif;
`;

export const AuthHeader = styled.header`
  height: 56px;
  padding: 13px 26px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #ffffff;
  position: relative;
  z-index: 2;
`;

export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 0;
  font-size: 16px;
  font-weight: 800;
  letter-spacing: 0.05em;
  color: #000000;

  img {
    width: 39px;
    height: 31px;
    object-fit: contain;
  }

  span {
    margin-left: -17px;
    position: relative;
    z-index: 1;
    top: 3px;
  }
`;

export const AuthContent = styled.main`
  width: 100%;
  height: calc(100vh - 56px);
  min-height: 582px;
  position: relative;
  overflow: hidden;
  background: #ffffff;
  border-radius: 0 0 0 90px;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 66.5%;
    background: #f5f6fb;
    border-radius: 0 0 0 120px;
    z-index: 0;
  }

  @media (min-width: 768px) and (max-width: 1199px) {
    height: auto;
    min-height: calc(100vh - 56px);
    padding: 60px 30px 70px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 50px;
  }

  @media (max-width: 767px) {
    height: auto;
    min-height: calc(100vh - 56px);
    padding: 62px 10px 76px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 50px;
  }
`;

export const BrandSection = styled.div`
  position: absolute;
  left: 33%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 390px;
  text-align: center;
  z-index: 2;

  h1 {
    margin: 0;
    font-size: 102px;
    font-weight: 900;
    line-height: 1;
    color: #000000;
  }

  p {
    margin: 15px 0 0;
    font-size: 16px;
    font-weight: 700;
    letter-spacing: 0.18em;
    color: #52555f;
  }

  @media (min-width: 768px) and (max-width: 1199px) {
    position: relative;
    left: auto;
    top: auto;
    transform: none;
    width: 100%;
    text-align: center;

    h1 {
      font-size: 102px;
    }

    p {
      margin-top: 9px;
    }
  }

  @media (max-width: 767px) {
    position: relative;
    left: auto;
    top: auto;
    transform: none;
    width: 100%;

    h1 {
      font-size: 64px;
    }

    p {
      margin-top: 16px;
      font-size: 13px;
    }
  }
`;

export const AuthCard = styled.section`
  position: absolute;
  right: 8.5%;
  top: 50%;
  transform: translateY(-50%);
  z-index: 3;
  width: 436px;
  box-sizing: border-box;
  padding: 50px 86px;
  box-shadow: 0 10px 60px 0 rgba(170, 178, 197, 0.2);
  background: #fff;
  border-radius: 30px;

  @media (min-width: 768px) and (max-width: 1199px) {
    position: relative;
    right: auto;
    top: auto;
    transform: none;
  }

  @media (max-width: 767px) {
    position: relative;
    top: auto;
    right: auto;
    transform: none;
    width: 100%;
    max-width: 436px;
    padding: 40px 29px;
  }
`;

export const AuthText = styled.p`
  margin: 0 0 20px;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.04em;
  color: #52555f;

  @media (max-width: 767px) {
    &.google-text {
      text-align: center;
    }
  }
`;

export const GoogleButton = styled.button`
  width: 122px;
  height: 40px;
  margin: 0 auto 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border: none;
  border-radius: 26px;
  background: #f6f7fb;
  box-shadow: 1px 2px 3px 0 rgba(170, 178, 197, 0.2);
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.02em;
  color: #000;
`;

export const AuthForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

export const Field = styled.label`
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.04em;
  color: #000;
`;

export const Input = styled.input`
  width: 100%;
  height: 52px;
  box-sizing: border-box;
  padding: 17px 20px;
  border: 1px solid transparent;
  border-radius: 30px;
  outline: none;
  background: #f6f7fb;
  font-size: 14px;
  font-weight: 400;
  color: #000000;
  letter-spacing: 0.04em;

  &:focus {
    border-color: #ff751d;
    background: #ffffff;
  }

  &::placeholder {
    color: #a6abb9;
  }
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 15px;
  margin-top: 3px;
`;

export const SubmitButton = styled.button`
  flex: 1;
  height: 44px;
  border: none;
  border-radius: 16px;
  background: #ff751d;
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: 1px 3px 5px 0 rgba(255, 107, 8, 0.35);
`;

export const SwitchButton = styled.button`
  flex: 1;
  height: 44px;
  border: none;
  border-radius: 16px;
  background: #f5f6fb;
  color: #52555f;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: 1px 3px 5px 0 rgba(82, 85, 95, 0.15);
`;

export const ErrorMessage = styled.p`
  margin: -1px 0 0;
  font-size: 10px;
  font-weight: 400;
  letter-spacing: 0.04em;
  color: #eb5757;
`;
