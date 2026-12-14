import styled from "styled-components";

export const HomeWrapper = styled.div`
  min-height: 100vh;
  font-family: "Roboto", sans-serif;
`;

export const HomeBackground = styled.main`
  position: relative;
  min-height: calc(100vh - 56px);
  height: auto;
  background: #ffffff;
  display: flex;
  flex-direction: column;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 66%;
    min-height: 500px;
    background: #f2f5fc;
    border-radius: 0 0 0 120px;
    pointer-events: none;
  }
`;

export const HomeContent = styled.div`
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 1060px;
  min-height: calc(100vh - 56px);
  height: auto;
  margin: 0 auto;
  padding: 40px 20px 20px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
`;

export const BalanceSection = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  margin-bottom: 48px;
  flex-shrink: 0;
`;

export const BalanceLabel = styled.span`
  font-weight: 500;
  font-size: 12px;
  letter-spacing: 0.02em;
  color: rgba(82, 85, 95, 0.7);
  white-space: nowrap;
  margin-right: 40px;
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
`;

export const FinanceIcon = styled.img`
  position: absolute;
  width: 84px;
  height: auto;
  object-fit: contain;
  opacity: 1;
  z-index: 1;
  pointer-events: none;
`;

export const MainCard = styled.section`
  position: relative;
  width: 100%;
  flex: none;
  min-height: 600px;
  height: auto;
  padding: 0 20px 30px;
  box-sizing: border-box;
  background: #ffffff;
  border-radius: 0 30px 30px 30px;
  box-shadow: 0 10px 60px rgba(170, 178, 197, 0.2);
  display: flex;
  flex-direction: column;
`;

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
`;

export const TransactionForm = styled.div`
  display: grid;
  grid-template-columns:
    auto
    minmax(0, 1fr)
    auto
    auto;

  align-items: center;
  gap: 15px;
  padding: 25px 0 61px;
  flex-shrink: 0;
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
`;

export const FieldsGroup = styled.div`
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns:
    minmax(0, 1.5fr)
    minmax(0, 1fr)
    minmax(90px, 0.6fr);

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
  }

  > * + * {
    border-left: 2px solid #f5f6fb;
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
`;

export const FormButton = styled.button`
  height: 44px;
  padding: 0 34px;
  border: none;
  border-radius: 16px;
  background: #ff751d;
  color: #ffffff;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.02em;
  white-space: nowrap;
  cursor: pointer;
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
`;

export const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 230px;
  gap: 30px;
  align-items: start;
  flex: none;
  min-height: 400px;
`;

export const TransactionsTable = styled.div`
  width: 100%;
  min-width: 0;
  height: 400px;
  min-height: 400px;
  display: flex;
  flex-direction: column;
  border: 2px solid #f5f6fb;
  border-radius: 14px 14px 0 0;
  background: #ffffff;
  overflow: hidden;
  box-sizing: border-box;
`;

export const TableHeader = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr 1.5fr 1.2fr 60px;
  align-items: center;
  flex-shrink: 0;
  height: 40px;
  padding: 0 20px;
  background: #f5f6fb;
  color: #000000;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.02em;

  span {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  span:nth-child(3) {
    text-align: center;
  }

  span:nth-child(4) {
    text-align: right;
  }

  span:last-child {
    text-align: right;
  }
`;

export const TransactionsBody = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-button {
    display: none !important;
    width: 0 !important;
    height: 0 !important;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: #ff751d;
    border-radius: 10px;
  }
`;

export const TableRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr 1.5fr 1.2fr 60px;
  align-items: center;
  min-height: 36px;
  padding: 4px 20px;
  border-bottom: 2px solid #f5f6fb;
  background: #ffffff;
  box-sizing: border-box;

  span {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-weight: 400;
    font-size: 12px;
    letter-spacing: 0.04em;
    color: #52555f;
  }

  .category {
    text-align: center;
  }

  .amount {
    text-align: right;
    font-weight: 700;
    white-space: nowrap;
  }

  .amount.expense {
    color: #e7192e;
  }

  .amount.income {
    color: #407946;
  }

  .delete-button {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    width: 100%;
    padding: 0;
    border: none;
    background: transparent;
    color: #52555f;
    cursor: pointer;

    svg {
      font-size: 16px;
      width: 26px;
      height: 26px;
      padding: 5px;
      border-radius: 50%;
      background: #f5f6fb;
      box-sizing: border-box;
    }
  }
`;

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
