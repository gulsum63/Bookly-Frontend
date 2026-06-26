import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    currentUser: null,
    // Liste der registrierten Nutzer ist Teil des State, damit sie zur
    // Laufzeit (z.B. durch die Registrierung) erweitert werden kann.
    registeredUsers: [
      { username: "sarah_read", email: "sarah@bookly.dev", password: "1234", role: "user" },
      { username: "admin_mike", email: "mike@bookly.dev", password: "admin", role: "admin" },
    ],
    status: "idle",
    error: null,
  },
  reducers: {
    login(state, action) {
      const { username, password } = action.payload;
      const user = state.registeredUsers.find(
        (u) => u.username === username && u.password === password
      );
      if (user) {
        state.currentUser = { username: user.username, role: user.role };
        state.error = null;
      } else {
        state.error = "Invalid username or password.";
      }
    },
    register(state, action) {
      const { username } = action.payload;
      const isTaken = state.registeredUsers.some((u) => u.username === username);
      if (isTaken) {
        state.error = "Username already taken.";
        return;
      }
      // Neuen Nutzer als "user" anlegen und direkt einloggen.
      const newUser = { ...action.payload, role: "user" };
      state.registeredUsers.push(newUser);
      state.currentUser = newUser;
      state.error = null;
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

export const { login, register, logout, clearAuthError } = authSlice.actions;

export const selectCurrentUser = (state) => state.auth.currentUser;
export const selectIsLoggedIn = (state) => state.auth.currentUser !== null;
export const selectIsAdmin = (state) => state.auth.currentUser?.role === "admin";
export const selectAuthError = (state) => state.auth.error;

export default authSlice.reducer;
