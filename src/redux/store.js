import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slices/authSlice";
import transactionsReducer from "./slices/transactionsSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    transactions: transactionsReducer,
  },
});

store.subscribe(() => {
  const transactions = store.getState().transactions.transactions;

  localStorage.setItem("investiq-transactions", JSON.stringify(transactions));
});
