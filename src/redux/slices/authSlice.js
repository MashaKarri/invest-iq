import { createSlice } from "@reduxjs/toolkit";

const getSavedUser = () => {
  try {
    const savedUser = localStorage.getItem("investiq-current-user");

    return savedUser ? JSON.parse(savedUser) : null;
  } catch {
    localStorage.removeItem("investiq-current-user");
    return null;
  }
};

const savedUser = getSavedUser();

const initialState = {
  user: savedUser,
  isLoggedIn: Boolean(savedUser),
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    setUser(state, action) {
      state.user = action.payload;
      state.isLoggedIn = Boolean(action.payload);
    },

    logout(state) {
      state.user = null;
      state.isLoggedIn = false;
    },
  },
});

export const { setUser, logout } = authSlice.actions;

export default authSlice.reducer;
