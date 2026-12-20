import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slices/authSlice";
import transactionsReducer from "./slices/transactionsSlice";
import balanceReducer from "./slices/balanceSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    transactions: transactionsReducer,
    balance: balanceReducer,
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
});
