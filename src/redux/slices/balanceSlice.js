import { createSlice } from "@reduxjs/toolkit";

const getSavedBalance = () => {
  try {
    const savedBalance = localStorage.getItem("investiq-balance");

    return savedBalance ? JSON.parse(savedBalance) : null;
  } catch {
    localStorage.removeItem("investiq-balance");
    return null;
  }
};

const initialState = {
  initialBalance: getSavedBalance(),
};

const balanceSlice = createSlice({
  name: "balance",
  initialState,

  reducers: {
    setInitialBalance(state, action) {
      state.initialBalance = action.payload;
    },
  },
});

export const { setInitialBalance } = balanceSlice.actions;

export default balanceSlice.reducer;
