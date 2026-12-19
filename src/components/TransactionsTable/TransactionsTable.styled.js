import styled from "styled-components";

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

  @media (min-width: 768px) and (max-width: 1199px) {
    height: 382px;
    min-height: 382px;
  }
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

  @media (min-width: 768px) and (max-width: 1199px) {
    grid-template-columns: 0.9fr 1.8fr 1.3fr 1fr 40px;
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

  @media (min-width: 768px) and (max-width: 1199px) {
    grid-template-columns: 0.9fr 1.8fr 1.3fr 1fr 40px;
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

export const DeleteModal = styled.div`
  position: relative;
  width: 380px;
  min-height: 194px;
  padding: 50px 57px 60px;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  background: #ffffff;
  border-radius: 30px;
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
  font-size: 20px;
  cursor: pointer;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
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
  background: transparent;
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
