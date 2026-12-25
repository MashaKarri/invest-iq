import styled from "styled-components";

export const Tabs = styled.div`
  display: flex;
  width: 280px;
  height: 40px;
  margin-left: -20px;
  transform: translateY(-40px);
  margin-bottom: -32px;
  overflow: hidden;
  border-radius: 18px 18px 0 0;
  background: #f2f5fc;
  flex-shrink: 0;

  @media (min-width: 768px) and (max-width: 1199px) {
    margin-left: -30px;
  }

  @media (max-width: 767px) {
    width: calc(100% + 28px);
    margin-left: -14px;
    transform: none;
    margin-bottom: -2px;
    overflow: visible;
    border-radius: 20px 20px 0 0;
    border-bottom: none;
    background: transparent;
  }
`;

export const Tab = styled.button`
  flex: 1;
  height: 100%;
  border: none;
  border-radius: 18px 18px 0 0;
  background: ${({ $active }) => ($active ? "#fefefe" : "#fafbfd")};
  color: ${({ $active }) => ($active ? "#ff751d" : "#000000")};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.02em;
  cursor: pointer;

  transition:
    background 0.2s ease,
    color 0.2s ease;

  @media (max-width: 767px) {
    position: relative;
    border-radius: 0;
    background: ${({ $active }) => ($active ? "#ffffff" : "#f5f6fb")};
    z-index: ${({ $active }) => ($active ? 2 : 1)};

    &:first-child {
      border-top-left-radius: 20px;
      border-top-right-radius: ${({ $active }) => ($active ? "16px" : "0")};
    }

    &:last-child {
      border-top-right-radius: 20px;
      border-top-left-radius: ${({ $active }) => ($active ? "16px" : "0")};
    }
  }
`;

export const TransactionForm = styled.div`
  display: grid;
  grid-template-columns:
    minmax(100px, auto)
    minmax(0, 1fr)
    minmax(110px, auto)
    minmax(110px, auto);

  align-items: center;
  gap: 15px;
  padding: 25px 0 61px;
  flex-shrink: 0;

  @media (min-width: 768px) and (max-width: 1199px) {
    grid-template-columns: auto minmax(0, 1fr);
    gap: 30px;
    padding: 28px 0 48px;
  }

  @media (max-width: 767px) {
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    padding: 18px 0 24px;
  }
`;

export const DateInput = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  height: 40px;
  min-width: 0;
  color: #52555f;
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.04em;
  white-space: nowrap;

  .calendar-button {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: none;
    background: transparent;
    color: #52555f;
    cursor: pointer;

    svg {
      font-size: 20px;
    }
  }

  .date-text {
    pointer-events: none;
  }

  input {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
    pointer-events: none;
  }

  @media (min-width: 768px) and (max-width: 1199px) {
    grid-column: 1;
    grid-row: 1;
  }

  @media (max-width: 767px) {
    grid-column: 1 / -1;
    justify-content: center;
    height: 36px;
  }
`;

export const FieldsGroup = styled.div`
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns:
    minmax(0, 1.2fr)
    minmax(0, 1.2fr)
    minmax(0, 1.1fr);

  width: 100%;
  min-width: 0;
  height: 44px;
  border: 2px solid #f5f6fb;
  border-radius: 16px 16px 16px 0;
  overflow: visible;
  background: transparent;
  box-sizing: border-box;

  > * {
    min-width: 0;
    height: 100%;
    border: none;
    border-radius: 0;
    background: transparent;
    box-sizing: border-box;
  }

  > * + * {
    border-left: 2px solid #f5f6fb;
  }

  @media (min-width: 768px) and (max-width: 1199px) {
    grid-column: 2;
    grid-row: 1;
  }

  @media (max-width: 767px) {
    grid-column: 1 / -1;
    grid-template-columns: minmax(0, 1fr);
    grid-auto-rows: 44px;
    height: auto;
    border-radius: 16px;

    > * {
      height: 44px;
    }

    > * + * {
      border-left: none;
      border-top: 2px solid #f5f6fb;
    }
  }
`;

export const DescriptionInput = styled.input`
  width: 100%;
  padding: 0 21px;
  outline: none;
  font-family: inherit;
  font-weight: 400;
  font-size: 12px;
  letter-spacing: 0.02em;
  color: #52555f;
  box-sizing: border-box;

  &::placeholder {
    color: #c7ccdc;
  }

  @media (max-width: 767px) {
    padding: 0 16px;
  }
`;

export const CategoryDropdown = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  min-width: 0;
  z-index: 30;
`;

export const CategoryDropdownButton = styled.button`
  width: 100%;
  height: 100%;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  border: none;
  border-radius: 0;
  background: #ffffff;
  font-family: inherit;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.02em;
  color: #52555f;
  cursor: pointer;
  box-sizing: border-box;

  span {
    display: block;
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    text-align: left;
  }

  .placeholder {
    color: #c7ccdc;
  }

  svg {
    flex-shrink: 0;
    width: 12px;
    height: 17px;
    color: #c7ccdc;
    stroke-width: 2;
  }

  @media (max-width: 767px) {
    height: 44px;
    padding: 0 16px;
    background: transparent;
  }
`;

export const CategoryDropdownMenu = styled.div`
  position: absolute;
  top: 100%;
  width: 100%;
  max-height: 365px;
  overflow-y: auto;
  overflow-x: hidden;
  background: #ffffff;
  border: 2px solid #f5f6fb;
  box-shadow: 0 3px 4px 0 rgba(170, 178, 197, 0.4);
  z-index: 100;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: #e5e7ef;
    border-radius: 4px;
  }

  &::-webkit-scrollbar-track {
    background: #ffffff;
  }

  @media (max-width: 767px) {
    max-height: 240px;
  }
`;

export const CategoryDropdownOption = styled.button`
  display: flex;
  align-items: center;
  width: 100%;
  min-height: 33px;
  padding: 10px 20px;
  border: none;
  background: ${({ $selected }) => ($selected ? "#f5f6fb;" : "#ffffff")};
  color: ${({ $selected }) => ($selected ? "#52555f;" : "#c7ccdc")};
  font-family: inherit;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.02em;
  text-align: left;
  cursor: pointer;
  box-sizing: border-box;

  &:hover {
    background: #f5f6fb;
    color: #52555f;
  }

  @media (max-width: 767px) {
    min-height: 40px;
    padding: 10px 16px;
  }
`;

export const AmountField = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 20px;
  box-sizing: border-box;

  svg {
    flex-shrink: 0;
    font-size: 15px;
    color: #52555f;
  }

  @media (max-width: 767px) {
    padding: 0 16px;
  }
`;

export const AmountCurrencyGroup = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 75px;
  align-items: center;
  width: 100%;
  min-width: 0;
  height: 100%;
  background: #ffffff;

  ${AmountField} {
    display: flex;
    align-items: center;
    gap: 6px;
    height: 100%;
    min-width: 0;
    padding: 0 8px 0 12px;
    box-sizing: border-box;

    svg {
      flex-shrink: 0;
    }
  }

  select {
    width: 75px;
    min-width: 0;
    height: 100%;
    padding: 0 5px;
    border: none;
    border-left: 2px solid #f5f6fb;
    outline: none;
    background: transparent;
    color: #52555f;
    font-family: inherit;
    font-size: 12px;
    cursor: pointer;
    box-sizing: border-box;
  }

  @media (max-width: 767px) {
    grid-template-columns: minmax(0, 1fr) 75px;

    ${AmountField} {
      padding: 0 8px 0 12px;
    }
  }
`;

export const AmountInput = styled.input`
  width: 100%;
  min-width: 0;
  padding: 0;
  border: none;
  outline: none;
  background: transparent;
  font-family: inherit;
  font-weight: 400;
  font-size: 12px;
  letter-spacing: 0.02em;
  text-align: right;
  color: #52555f;

  &::placeholder {
    color: #c7ccdc;
  }

  @media (max-width: 767px) {
    text-align: left;
  }
`;

export const FormButton = styled.button`
  height: 44px;
  padding: 0 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border: none;
  border-radius: 16px;
  background: #ff751d;
  color: #ffffff;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.02em;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.2s ease;

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }

  @media (min-width: 768px) and (max-width: 1199px) {
    grid-column: 2;
    grid-row: 2;
    justify-self: start;
    min-width: 125px;
  }

  @media (max-width: 767px) {
    width: 100%;
    padding: 0 12px;
  }
`;

export const ClearButton = styled.button`
  height: 44px;
  padding: 0 25px;
  border: 2px solid #f5f6fb;
  border-radius: 16px;
  background: transparent;
  color: #52555f;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.02em;
  white-space: nowrap;
  cursor: pointer;

  @media (min-width: 768px) and (max-width: 1199px) {
    grid-column: 2;
    grid-row: 2;
    justify-self: start;
    margin-left: 145px;
  }

  @media (max-width: 767px) {
    width: 100%;
    padding: 0 12px;
  }
`;
