import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { logout } from "../../redux/slices/authSlice";
import { selectUser } from "../../redux/selectors/authSelectors";

import logo from "../../assets/logo.png";
import { RxCross2 } from "react-icons/rx";

import {
  HeaderWrapper,
  Logo,
  HeaderRight,
  Avatar,
  UserName,
  Divider,
  HeaderLink,
  ModalOverlay,
  LogoutModal,
  CloseButton,
  ModalText,
  ModalButtons,
  ConfirmButton,
  CancelButton,
} from "./Header.styled.js";

function Header() {
  const user = useSelector(selectUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("investiq-current-user");

    dispatch(logout());

    setIsModalOpen(false);

    navigate("/", { replace: true });

    toast.success("Ви успішно вийшли з акаунта!");
  };

  return (
    <>
      <HeaderWrapper>
        <Logo>
          <img src={logo} alt="InvestIQ logo" />
          <span>INVESTIQ</span>
        </Logo>

        <HeaderRight>
          <Avatar>{user?.name?.trim()?.charAt(0).toUpperCase() || "U"}</Avatar>

          <UserName>{user?.name || "User Name"}</UserName>

          <Divider />

          <HeaderLink onClick={() => setIsModalOpen(true)}>Вийти</HeaderLink>
        </HeaderRight>
      </HeaderWrapper>

      {isModalOpen && (
        <ModalOverlay onClick={() => setIsModalOpen(false)}>
          <LogoutModal onClick={(event) => event.stopPropagation()}>
            <CloseButton onClick={() => setIsModalOpen(false)}>
              <RxCross2 />
            </CloseButton>

            <ModalText>Ви дійсно хочете вийти?</ModalText>

            <ModalButtons>
              <ConfirmButton onClick={handleLogout}>ТАК</ConfirmButton>

              <CancelButton onClick={() => setIsModalOpen(false)}>
                НІ
              </CancelButton>
            </ModalButtons>
          </LogoutModal>
        </ModalOverlay>
      )}
    </>
  );
}

export default Header;
