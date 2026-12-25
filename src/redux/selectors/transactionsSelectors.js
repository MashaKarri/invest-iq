import { convertCurrency } from "../../helpers/currencyHelpers";

export const selectUser = (state) => state.auth.user;

export const selectIsLoggedIn = (state) => state.auth.isLoggedIn;

export const selectTransactions = (state) => state.transactions.transactions;

const getDisplayCurrency = (state) => state.currency.displayCurrency || "UAH";

const getRates = (state) => state.currency.rates || {};

const convertAmount = (state, amount, currency = "UAH") => {
  const displayCurrency = getDisplayCurrency(state);
  const rates = getRates(state);

  return convertCurrency(amount, currency, displayCurrency, rates);
};

export const selectExpenses = (state) =>
  selectTransactions(state).filter(
    (transaction) => transaction.type === "expense",
  );

export const selectIncomes = (state) =>
  selectTransactions(state).filter(
    (transaction) => transaction.type === "income",
  );

export const selectTotalExpenses = (state) =>
  selectExpenses(state).reduce((total, transaction) => {
    const amount = convertAmount(
      state,
      transaction.amount,
      transaction.currency || "UAH",
    );

    return total + (amount ?? 0);
  }, 0);

export const selectTotalIncomes = (state) =>
  selectIncomes(state).reduce((total, transaction) => {
    const amount = convertAmount(
      state,
      transaction.amount,
      transaction.currency || "UAH",
    );

    return total + (amount ?? 0);
  }, 0);

export const selectBalance = (state) =>
  selectTotalIncomes(state) - selectTotalExpenses(state);

export const selectExpensesByCategory = (state) => {
  const expenses = selectExpenses(state);

  return expenses.reduce((result, transaction) => {
    const category = transaction.category;

    const amount = convertAmount(
      state,
      transaction.amount,
      transaction.currency || "UAH",
    );

    result[category] = (result[category] || 0) + (amount ?? 0);

    return result;
  }, {});
};

export const selectInitialBalance = (state) => {
  const userEmail = state.auth.user?.email;

  if (!userEmail) return null;

  const balance = state.balance.balances[userEmail];

  if (balance === null || balance === undefined) return null;

  const amount = typeof balance === "number" ? balance : balance.amount;

  const currency =
    typeof balance === "number" ? "UAH" : balance.currency || "UAH";

  return convertAmount(state, amount, currency);
};

export const selectCurrentBalance = (state) => {
  const initialBalance = selectInitialBalance(state) ?? 0;

  const userEmail = state.auth.user?.email;

  if (!userEmail) return 0;

  const transactions = state.transactions.transactions.filter(
    (transaction) => transaction.userEmail === userEmail,
  );

  const incomes = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => {
      const amount = convertAmount(
        state,
        transaction.amount,
        transaction.currency || "UAH",
      );

      return total + (amount ?? 0);
    }, 0);

  const expenses = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => {
      const amount = convertAmount(
        state,
        transaction.amount,
        transaction.currency || "UAH",
      );

      return total + (amount ?? 0);
    }, 0);

  return initialBalance + incomes - expenses;
};
