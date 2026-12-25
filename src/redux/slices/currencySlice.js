import { createSlice } from "@reduxjs/toolkit";

const getSavedCurrency = () => {
  try {
    const saved = localStorage.getItem("investiq-currency");
    return saved ? JSON.parse(saved) : null;
  } catch {
    localStorage.removeItem("investiq-currency");
    return null;
  }
};

const savedCurrency = getSavedCurrency();

const initialState = {
  displayCurrency: savedCurrency?.displayCurrency || "UAH",
  rates: savedCurrency?.rates || {},
  ratesDate: savedCurrency?.ratesDate || null,
  isLoading: false,
  error: null,
};

const currencySlice = createSlice({
  name: "currency",
  initialState,
  reducers: {
    setDisplayCurrency(state, action) {
      state.displayCurrency = action.payload;
    },

    setRates(state, action) {
      state.rates = {
        EUR: 1,
        ...action.payload.rates,
      };

      state.ratesDate = action.payload.date;
      state.error = null;
      state.isLoading = false;
    },

    setRatesLoading(state, action) {
      state.isLoading = action.payload;
    },

    setRatesError(state, action) {
      state.error = action.payload;
    },
  },
});

export const { setDisplayCurrency, setRates, setRatesLoading, setRatesError } =
  currencySlice.actions;

export default currencySlice.reducer;
