import { createSlice } from "@reduxjs/toolkit";

const getSavedTransactions = () => {
  try {
    const savedTransactions = localStorage.getItem("investiq-transactions");
    return savedTransactions ? JSON.parse(savedTransactions) : [];
  } catch {
    localStorage.removeItem("investiq-transactions");
    return [];
  }
};

const initialState = {
  transactions: getSavedTransactions(),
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
