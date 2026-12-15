import { IoTrashOutline } from "react-icons/io5";

import {
  TransactionsTable as TransactionsTableStyled,
  TableHeader,
  TransactionsBody,
  TableRow,
} from "./TransactionsTable.styled.js";

function TransactionsTable({
  visibleTransactions,
  emptyRowsCount,
  formatDate,
  formatAmount,
  handleDeleteTransaction,
}) {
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
              {formatAmount(transaction.amount, transaction.type)}
            </span>

            <button
              type="button"
              className="delete-button"
              aria-label={`Видалити ${transaction.description}`}
              onClick={() => handleDeleteTransaction(transaction.id)}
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
    </TransactionsTableStyled>
  );
}

export default TransactionsTable;
