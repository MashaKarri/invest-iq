import { createSlice } from "@reduxjs/toolkit";

const getSavedBalances = () => {
  try {
    const savedBalances = localStorage.getItem("investiq-balances");

    if (!savedBalances) return {};

    const balances = JSON.parse(savedBalances);

    return Object.fromEntries(
      Object.entries(balances).map(([email, balance]) => [
        email,
        typeof balance === "number"
          ? { amount: balance, currency: "UAH" }
          : {
              amount: balance.amount,
              currency: balance.currency || "UAH",
            },
      ]),
    );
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
      const { email, balance, currency = "UAH" } = action.payload;

      state.balances[email] = {
        amount: balance,
        currency,
      };
    },
  },
});

export const { setInitialBalance } = balanceSlice.actions;

export default balanceSlice.reducer;
