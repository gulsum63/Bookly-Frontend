import { createSlice } from "@reduxjs/toolkit";

const DEMO_USERS = [
  { username: "sarah_read", password: "1234", role: "user" },
  { username: "admin_mike", password: "admin", role: "admin" },
];

const authSlice = createSlice({
  name: "auth",
  initialState: {
    currentUser: null,
    status: "idle",
    error: null,
  },
  reducers: {
    login(state, action) {
      const { username, password } = action.payload;
      const user = DEMO_USERS.find(
        (u) => u.username === username && u.password === password
      );
      if (user) {
        state.currentUser = { username: user.username, role: user.role };
        state.error = null;
      } else {
        state.error = "Invalid username or password.";
      }
    },
    logout(state) {
      state.currentUser = null;
      state.error = null;
    },
    clearAuthError(state) {
      state.error = null;
    },
  },
});

export const { login, logout, clearAuthError } = authSlice.actions;

export const selectCurrentUser = (state) => state.auth.currentUser;
export const selectIsLoggedIn = (state) => state.auth.currentUser !== null;
export const selectIsAdmin = (state) => state.auth.currentUser?.role === "admin";
export const selectAuthError = (state) => state.auth.error;

export default authSlice.reducer;
