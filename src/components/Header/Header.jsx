import { useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { logout } from "../../redux/slices/authSlice";
import { selectUser } from "../../redux/selectors/authSelectors";

import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";
import LoadingSpinner from "../LoadingSpinner/LoadingSpinner";

import logo from "../../assets/logo.png";
import { RxCross2 } from "react-icons/rx";
import { IoExitOutline } from "react-icons/io5";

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
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const isLoggingOutRef = useRef(false);

  const handleLogout = async () => {
    if (isLoggingOutRef.current) return;

    isLoggingOutRef.current = true;
    setIsLoggingOut(true);

    await new Promise((resolve) => requestAnimationFrame(resolve));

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
          <LanguageSwitcher />

          <Avatar>{user?.name?.trim()?.charAt(0).toUpperCase() || "U"}</Avatar>

          <UserName>{user?.name || "User Name"}</UserName>

          <Divider />

          <HeaderLink onClick={() => setIsModalOpen(true)}>
            <span>Вийти</span>
            <IoExitOutline className="logout-icon" />
          </HeaderLink>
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
              <ConfirmButton onClick={handleLogout} disabled={isLoggingOut}>
                {isLoggingOut ? (
                  <>
                    <LoadingSpinner size={16} />
                    ВИХІД...
                  </>
                ) : (
                  "ТАК"
                )}
              </ConfirmButton>

              <CancelButton
                onClick={() => setIsModalOpen(false)}
                disabled={isLoggingOut}
              >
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
