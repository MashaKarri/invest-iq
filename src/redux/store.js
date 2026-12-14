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

  if (state.balance.initialBalance !== null) {
    localStorage.setItem(
      "investiq-balance",
      JSON.stringify(state.balance.initialBalance),
    );
  } else {
    localStorage.removeItem("investiq-balance");
  }
});
