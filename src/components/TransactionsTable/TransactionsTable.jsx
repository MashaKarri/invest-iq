import { useState, useRef } from "react";
import { IoTrashOutline } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";

import LoadingSpinner from "../LoadingSpinner/LoadingSpinner";

import {
  TransactionsTable as TransactionsTableStyled,
  TableHeader,
  TransactionsBody,
  TableRow,
  ModalOverlay,
  DeleteModal,
  CloseButton,
  ModalText,
  ModalButtons,
  ConfirmButton,
  CancelButton,
} from "./TransactionsTable.styled.js";

function TransactionsTable({
  visibleTransactions,
  emptyRowsCount,
  formatDate,
  formatAmount,
  handleDeleteTransaction,
}) {
  const [transactionToDelete, setTransactionToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const isDeletingRef = useRef(false);

  const handleConfirmDelete = async () => {
    if (isDeletingRef.current || transactionToDelete === null) return;

    isDeletingRef.current = true;
    setIsDeleting(true);

    try {
      await new Promise((resolve) => requestAnimationFrame(resolve));

      handleDeleteTransaction(transactionToDelete);

      setTransactionToDelete(null);
    } finally {
      isDeletingRef.current = false;
      setIsDeleting(false);
    }
  };

  return (
    <TransactionsTableStyled>
      <TableHeader>
        <span>ДАТА</span>
        <span>ОПИС</span>
        <span>КАТЕГОРІЯ</span>
        <span>СУМА</span>
        <span></span>
      </TableHeader>

      <TransactionsBody>
        {visibleTransactions.map((transaction) => (
          <TableRow key={transaction.id}>
            <span>{formatDate(transaction.date)}</span>

            <span>{transaction.description}</span>

            <span className="category">{transaction.category}</span>

            <span
              className={`amount ${
                transaction.type === "income" ? "income" : "expense"
              }`}
            >
              {formatAmount(
                transaction.amount,
                transaction.type,
                transaction.currency || "UAH",
              )}
            </span>

            <button
              type="button"
              className="delete-button"
              aria-label={`Видалити ${transaction.description}`}
              onClick={() => setTransactionToDelete(transaction.id)}
            >
              <IoTrashOutline />
            </button>
          </TableRow>
        ))}

        {Array.from({ length: emptyRowsCount }).map((_, index) => (
          <TableRow key={`empty-${index}`}>
            <span></span>
            <span></span>
            <span className="category"></span>
            <span className="amount"></span>
            <span></span>
          </TableRow>
        ))}
      </TransactionsBody>

      {transactionToDelete !== null && (
        <ModalOverlay
          onClick={() => {
            if (!isDeleting) setTransactionToDelete(null);
          }}
        >
          <DeleteModal onClick={(event) => event.stopPropagation()}>
            <CloseButton
              type="button"
              onClick={() => setTransactionToDelete(null)}
              disabled={isDeleting}
            >
              <RxCross2 />
            </CloseButton>

            <ModalText>Ви впевнені?</ModalText>

            <ModalButtons>
              <ConfirmButton
                type="button"
                onClick={handleConfirmDelete}
                disabled={isDeleting}
              >
                {isDeleting ? (
                  <>
                    <LoadingSpinner size={16} />
                    ВИДАЛЕННЯ...
                  </>
                ) : (
                  "ТАК"
                )}
              </ConfirmButton>

              <CancelButton
                type="button"
                onClick={() => setTransactionToDelete(null)}
                disabled={isDeleting}
              >
                НІ
              </CancelButton>
            </ModalButtons>
          </DeleteModal>
        </ModalOverlay>
      )}
    </TransactionsTableStyled>
  );
}

export default TransactionsTable;
