import styled from "styled-components";

export const BalanceSection = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  margin-bottom: 48px;
  flex-shrink: 0;

  @media (min-width: 768px) and (max-width: 1199px) {
    justify-content: center;
    margin-bottom: 98px;
    gap: 0;
    padding-left: 116px;
  }

  @media (max-width: 767px) {
    flex-direction: column;
    align-items: center;
    gap: 10px;
    margin-bottom: 24px;
    padding-left: 0;
  }
`;

export const BalanceLabel = styled.span`
  font-weight: 500;
  font-size: 12px;
  letter-spacing: 0.02em;
  color: rgba(82, 85, 95, 0.7);
  white-space: nowrap;
  margin-right: 40px;

  @media (min-width: 768px) and (max-width: 1199px) {
    margin-right: 20px;
  }

  @media (max-width: 767px) {
    order: 2;
    margin-right: 0;
  }
`;

export const BalanceValue = styled.div`
  position: relative;
  z-index: 50;
  min-width: 125px;
  height: 44px;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  border: 2px solid #ffffff;
  border-radius: 16px;
  background: transparent;
  color: #000000;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.02em;
  text-align: right;
  white-space: nowrap;
  margin-right: 15px;
  box-sizing: border-box;
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum";
  cursor: pointer;

  input {
    width: 110px;
    min-width: 0;
    padding: 0;
    border: none;
    outline: none;
    background: transparent;
    font-family: inherit;
    font-size: inherit;
    font-weight: inherit;
    letter-spacing: inherit;
    color: #000000;
    text-align: right;
  }

  input::placeholder {
    color: #000000;
    opacity: 1;
  }

  @media (max-width: 767px) {
    order: 3;
    width: 100%;
    max-width: 240px;
    justify-content: center;
    margin-right: 0;
    border-radius: 22px;
    text-align: center;

    input {
      width: 100%;
      text-align: center;
    }
  }
`;

export const ConfirmButton = styled.button`
  height: 44px;
  padding: 0 20px;
  border: 2px solid #ffffff;
  border-radius: 16px;
  background: transparent;
  font-weight: 400;
  font-size: 12px;
  letter-spacing: 0.02em;
  color: rgba(82, 85, 95, 0.7);
  cursor: pointer;
  white-space: nowrap;

  @media (max-width: 767px) {
    order: 4;
    width: 100%;
    max-width: 240px;
    border-radius: 22px;
  }
`;

export const AccountsLink = styled.button`
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  gap: 15px;
  border: none;
  background: transparent;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.04em;
  color: rgba(82, 85, 95, 0.7);
  cursor: pointer;
  white-space: nowrap;

  svg {
    color: #52555f;
    font-size: 18px;
  }

  @media (min-width: 768px) and (max-width: 1199px) {
    position: static;
    transform: none;
    margin-left: auto;
  }

  @media (max-width: 767px) {
    order: 1;
    position: static;
    transform: none;
    margin: 0 0 8px;
    gap: 10px;
  }
`;

export const BalanceTooltip = styled.div`
  position: absolute;
  top: calc(100% + 18px);
  left: 0;
  width: 292px;
  padding: 30px;
  box-sizing: border-box;
  background: linear-gradient(117.84deg, #1d346a 2.78%, #031634 69.77%);
  color: #ffffff;
  border-radius: 30px;
  text-align: left;
  white-space: normal;
  z-index: 10;

  animation: tooltipAppear 0.45s ease-out forwards;

  @keyframes tooltipAppear {
    from {
      transform: translateY(-10px);
    }

    to {
      transform: translateY(0);
    }
  }

  &::before {
    content: "";
    position: absolute;
    top: -15px;
    left: 52px;
    width: 30px;
    height: 16px;
    clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
    background: inherit;
    background-size: 292px 200px;
    background-position: -52px 17px;
  }

  @media (max-width: 767px) {
    left: 50%;
    transform: translateX(-50%);
    width: calc(100vw - 32px);
    max-width: 292px;
    padding: 20px;

    @keyframes tooltipAppear {
      from {
        transform: translate(-50%, -10px);
      }

      to {
        transform: translate(-50%, 0);
      }
    }

    &::before {
      left: 50%;
      transform: translateX(-50%);
    }
  }
`;

export const TooltipTitle = styled.p`
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 400;
  line-height: 143%;
  letter-spacing: 0.02em;
`;

export const TooltipText = styled.p`
  margin: 0;
  font-size: 12px;
  font-weight: 400;
  line-height: 133%;
  letter-spacing: 0.02em;
`;
