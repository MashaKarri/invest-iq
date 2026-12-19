import styled from "styled-components";
import { Link } from "react-router-dom";

export const ReportsBackground = styled.main`
  position: relative;
  min-height: calc(100vh - 56px);
  background: #ffffff;
  display: flex;
  flex-direction: column;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 53%;
    min-height: 582px;
    background: #f5f6fb;
    border-radius: 0 0 0 120px;
  }

  @media (max-width: 767px) {
    &::before {
      height: 342px;
      min-height: 342px;
    }
  }
`;

export const ReportsContent = styled.div`
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 1060px;
  margin: 0 auto;
  padding: 40px 20px 70px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 30px;

  @media (min-width: 768px) and (max-width: 1199px) {
    padding: 40px 54px 76px;
  }

  @media (max-width: 767px) {
    padding: 16px 20px 52px;
  }
`;

export const ReportsToolbar = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 50px;
  margin-bottom: 5px;

  @media (min-width: 768px) and (max-width: 1199px) {
    gap: 15px;
  }

  @media (max-width: 767px) {
    flex-direction: column;
    align-items: stretch;
    gap: 16px;
    margin-bottom: 0;
  }
`;

export const BackLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 15px;
  text-decoration: none;
  color: rgba(82, 85, 95, 0.7);
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.04em;
  white-space: nowrap;

  span:first-child {
    color: #ff751d;
    font-size: 24px;
    display: flex;
    align-items: center;
  }

  @media (max-width: 767px) {
    align-self: flex-start;
    gap: 0;

    span:last-child {
      display: none;
    }
  }
`;

export const BalanceGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 25px;

  @media (min-width: 768px) and (max-width: 1199px) {
    gap: 20px;
  }

  @media (max-width: 767px) {
    order: 2;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }
`;

export const BalanceLabel = styled.span`
  color: rgba(82, 85, 95, 0.7);
  font-weight: 500;
  font-size: 12px;
  letter-spacing: 0.02em;
  white-space: nowrap;
`;

export const BalanceValue = styled.div`
  min-width: 125px;
  height: 44px;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  border: 2px solid #ffffff;
  border-radius: 16px;
  font-weight: 700;
  font-size: 12px;
  letter-spacing: 0.02em;
  white-space: nowrap;

  @media (max-width: 767px) {
    width: 100%;
    max-width: 183px;
    border-radius: 22px;
    background: transparent;
  }
`;

export const PeriodSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 7px;

  @media (max-width: 767px) {
    order: 1;
  }
`;

export const PeriodLabel = styled.span`
  font-weight: 400;
  font-size: 12px;
  letter-spacing: 0.04em;
  color: rgba(82, 85, 95, 0.7);
`;

export const PeriodValue = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;

  span {
    font-weight: 700;
    font-size: 14px;
    letter-spacing: 0.02em;
    text-align: center;
    color: #000000;
  }

  @media (min-width: 768px) and (max-width: 1199px) {
    gap: 12px;
  }

  @media (max-width: 767px) {
    gap: 20px;
  }
`;

export const PeriodArrow = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  background: transparent;
  color: #ff751d;
  cursor: pointer;

  svg {
    display: block;
  }
`;

export const TotalsCard = styled.div`
  width: 100%;
  min-height: 50px;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  box-sizing: border-box;
  border-radius: 30px;
  background: #ffffff;
  box-shadow: 0 10px 60px 0 rgba(170, 178, 197, 0.2);

  @media (max-width: 767px) {
    min-height: 85px;
    padding: 20px 14px;
    gap: 0;
    border-radius: 20px;
    box-shadow: 5px 10px 20px 0 rgba(170, 178, 197, 0.4);
  }
`;

export const TotalItem = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;

  & + & {
    padding-left: 20px;
    border-left: 1px solid #eeeeee;
  }

  @media (max-width: 767px) {
    flex: 1;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;

    & + & {
      padding-left: 0;
      border-left: 1px solid #e0e5eb;
    }
  }
`;

export const TotalLabel = styled.span`
  font-weight: 700;
  font-size: 14px;
  color: #52555f;
  white-space: nowrap;
`;

export const TotalAmount = styled.span`
  font-weight: 700;
  font-size: 14px;
  letter-spacing: 0.04em;
  color: ${({ $type }) => ($type === "expense" ? "#e53935;" : "#407946")};
  white-space: nowrap;
`;

export const ChartCard = styled.section`
  width: 100%;
  height: 422px;
  padding: 30px 150px 19px;
  box-sizing: border-box;
  background: #ffffff;
  border-radius: 30px;
  box-shadow: 0 10px 60px 0 rgba(170, 178, 197, 0.2);

  @media (min-width: 768px) and (max-width: 1199px) {
    padding: 25px 15px 19px;
  }

  @media (max-width: 767px) {
    height: ${({ $mobileHeight }) => `${$mobileHeight || 280}px`};
    padding: 16px 12px 16px;
    border-radius: 20px;
    box-shadow: none;
    background: transparent;
  }
`;

export const ChartWrapper = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
`;
