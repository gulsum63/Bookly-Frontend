import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    currentUser: null,
    status: "idle",
    error: null,
  },
  reducers: {
    login: () => {},
    logout: () => {},
    clearAuthError: () => {},
  },
});

export const { login, logout, clearAuthError } = authSlice.actions;

export const selectCurrentUser = (state) => state.auth.currentUser;
export const selectIsLoggedIn = (state) => state.auth.currentUser !== null;
export const selectIsAdmin = (state) => state.auth.currentUser?.role === "admin";
export const selectAuthError = (state) => state.auth.error;

export default authSlice.reducer;
