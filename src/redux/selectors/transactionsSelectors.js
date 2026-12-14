export const selectTransactions = (state) => state.transactions.transactions;

export const selectExpenses = (state) =>
  selectTransactions(state).filter(
    (transaction) => transaction.type === "expense",
  );

export const selectIncomes = (state) =>
  selectTransactions(state).filter(
    (transaction) => transaction.type === "income",
  );

export const selectTotalExpenses = (state) =>
  selectExpenses(state).reduce(
    (total, transaction) => total + transaction.amount,
    0,
  );

export const selectTotalIncomes = (state) =>
  selectIncomes(state).reduce(
    (total, transaction) => total + transaction.amount,
    0,
  );

export const selectBalance = (state) =>
  selectTotalIncomes(state) - selectTotalExpenses(state);

export const selectExpensesByCategory = (state) => {
  const expenses = selectExpenses(state);

  return expenses.reduce((result, transaction) => {
    const category = transaction.category;

    result[category] = (result[category] || 0) + transaction.amount;

    return result;
  }, {});
};

export const selectCurrentBalance = (state) => {
  if (state.balance.initialBalance === null) return 0;

  const userEmail = state.auth.user?.email;

  const transactions = state.transactions.transactions.filter(
    (transaction) => transaction.userEmail === userEmail,
  );

  const incomes = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const expenses = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

  return state.balance.initialBalance + incomes - expenses;
};
