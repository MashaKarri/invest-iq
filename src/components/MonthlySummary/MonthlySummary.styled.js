import styled from "styled-components";

export const SummaryCard = styled.aside`
  width: 230px;
  height: 268px;
  min-width: 0;
  display: grid;
  grid-template-rows: 40px 228px;
  overflow: hidden;
  border-radius: 14px 14px 14px 0;
  background: #f5f6fb;
  box-sizing: border-box;

  @media (min-width: 768px) and (max-width: 1199px) {
    position: absolute;
    top: calc(100% + 40px);
    left: 0;
  }

  @media (max-width: 767px) {
    position: static;
    width: 100%;
    height: auto;
    border-radius: 14px;
  }
`;

export const SummaryTitle = styled.div`
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 2px solid #ffffff;
  font-weight: 700;
  font-size: 12px;
  letter-spacing: 0.02em;
  color: #000000;
  box-sizing: border-box;
`;

export const SummaryContent = styled.div`
  height: 228px;
  display: grid;
  grid-template-rows: repeat(6, 38px);
  overflow: hidden;
  box-sizing: border-box;
`;

export const SummaryRow = styled.div`
  height: 38px;
  min-height: 38px;
  padding: 0 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  border-bottom: 2px solid #ffffff;
  box-sizing: border-box;

  &:last-child {
    border-bottom: none;
  }
`;

export const SummaryMonth = styled.span`
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.04em;
  color: #52555f;
  white-space: nowrap;
`;

export const SummaryAmount = styled.span`
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.04em;
  color: #52555f;
  white-space: nowrap;
  text-align: right;
  font-variant-numeric: tabular-nums;
`;
