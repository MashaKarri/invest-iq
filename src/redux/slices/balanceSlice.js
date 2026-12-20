import { createSlice } from "@reduxjs/toolkit";

const getSavedBalances = () => {
  try {
    const savedBalances = localStorage.getItem("investiq-balances");

    return savedBalances ? JSON.parse(savedBalances) : {};
  } catch {
    localStorage.removeItem("investiq-balances");
    return {};
  }
};

const initialState = {
  balances: getSavedBalances(),
};

const balanceSlice = createSlice({
  name: "balance",
  initialState,

  reducers: {
    setInitialBalance(state, action) {
      const { email, balance } = action.payload;

      state.balances[email] = balance;
    },
  },
});

export const { setInitialBalance } = balanceSlice.actions;

export default balanceSlice.reducer;
