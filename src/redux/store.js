import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slices/authSlice";
import transactionsReducer from "./slices/transactionsSlice";
import balanceReducer from "./slices/balanceSlice";
import currencyReducer from "./slices/currencySlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    transactions: transactionsReducer,
    balance: balanceReducer,
    currency: currencyReducer,
  },
});

store.subscribe(() => {
  const state = store.getState();

  localStorage.setItem(
    "investiq-transactions",
    JSON.stringify(state.transactions.transactions),
  );

  localStorage.setItem(
    "investiq-balances",
    JSON.stringify(state.balance.balances),
  );

  localStorage.setItem(
    "investiq-currency",
    JSON.stringify({
      displayCurrency: state.currency.displayCurrency,
      rates: state.currency.rates,
      ratesDate: state.currency.ratesDate,
    }),
  );
});
