import styled from "styled-components";

export const HeaderWrapper = styled.header`
  width: 100%;
  height: 56px;
  padding: 13px 44px 12px 26px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #ffffff;
  border-bottom: 1px solid #f0f0f0;

  @media (min-width: 768px) and (max-width: 1199px) {
    padding: 12px 24px;
  }

  @media (max-width: 767px) {
    padding: 12px 19px;
  }
`;

export const Logo = styled.div`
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

export const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  font-weight: 400;
  font-size: 12px;
  letter-spacing: 0.04em;
  color: #52555f;

  @media (max-width: 767px) {
    gap: 15px;
  }
`;

export const Avatar = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #f5f6fa;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  color: #52555f;
`;

export const UserName = styled.span`
  margin-left: 10px;
  white-space: nowrap;

  @media (max-width: 767px) {
    display: none;
  }
`;

export const Divider = styled.div`
  width: 1px;
  height: 36px;
  background-color: #e0e5eb;
  margin-left: 20px;
  margin-right: 20px;

  @media (max-width: 767px) {
    display: none;
  }
`;

export const HeaderLink = styled.button`
  border: none;
  background: transparent;
  cursor: pointer;
  font-weight: 400;
  font-size: 12px;
  letter-spacing: 0.04em;
  color: #52555f;

  .logout-icon {
    display: none;
  }

  @media (max-width: 767px) {
    span {
      display: none;
    }

    .logout-icon {
      display: block;
      font-size: 16px;
    }
  }
`;

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.45);
`;

export const LogoutModal = styled.div`
  position: relative;
  width: 380px;
  min-height: 194px;
  padding: 50px 57px 60px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #ffffff;
  border-radius: 30px;

  @media (max-width: 767px) {
    width: calc(100% - 40px);
    max-width: 320px;
    min-height: auto;
    padding: 40px 20px 30px;
    border-radius: 20px;
  }
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 20px;
  right: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  background: transparent;
  color: #52555f;
  font-size: 18px;
  cursor: pointer;
`;

export const ModalText = styled.p`
  margin: 0 0 20px;
  color: #52555f;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.02em;
  text-align: center;
`;

export const ModalButtons = styled.div`
  display: flex;
  justify-content: center;
  gap: 15px;
  width: 100%;
`;

export const ConfirmButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 125px;
  height: 44px;
  border: none;
  border-radius: 16px;
  background: #ff751d;
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.02em;
  cursor: pointer;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const CancelButton = styled.button`
  width: 125px;
  height: 44px;
  border: 2px solid #f5f6fb;
  border-radius: 16px;
  background: #ffffff;
  color: #52555f;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.02em;
  cursor: pointer;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const LanguageSelect = styled.select`
  appearance: none;
  -webkit-appearance: none;
  min-width: 125px;
  height: 36px;
  margin-right: 16px;
  padding: 0 34px 0 14px;
  border: 1px solid #e8eaf0;
  border-radius: 12px;
  background-color: #ffffff;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2352555f' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  color: #52555f;
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  outline: none;
  transition:
    border-color 0.2s ease,

  &:hover {
    border-color: #ff751d;
  }

  &:focus {
    border-color: #ff751d;
  }

  option {
    color: #52555f;
    background-color: #ffffff;
  }

  @media (max-width: 767px) {
    min-width: 105px;
    height: 34px;
    padding-left: 9px;
    font-size: 11px;
  }
`;
