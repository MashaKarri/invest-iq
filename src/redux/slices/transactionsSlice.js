import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  transactions: [],
};

const transactionsSlice = createSlice({
  name: "transactions",
  initialState,

  reducers: {
    addTransaction(state, action) {
      state.transactions.push(action.payload);
    },

    removeTransaction(state, action) {
      state.transactions = state.transactions.filter(
        (transaction) => transaction.id !== action.payload,
      );
    },

    clearTransactions(state) {
      state.transactions = [];
    },

    setTransactions(state, action) {
      state.transactions = action.payload;
    },
  },
});

export const {
  addTransaction,
  removeTransaction,
  clearTransactions,
  setTransactions,
} = transactionsSlice.actions;

export default transactionsSlice.reducer;
