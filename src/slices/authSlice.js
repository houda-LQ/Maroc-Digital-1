// src/slices/authSlice.js
import { createSlice } from "@reduxjs/toolkit";

// Récupère l'auth depuis localStorage si existante
const storedAuth = JSON.parse(localStorage.getItem("auth")) || {
  user: null,
  token: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: storedAuth.user,
    token: storedAuth.token,
    isAuthenticated: storedAuth.isAuthenticated,
  },
  reducers: {
    login: (state, action) => {
      const { user, token } = action.payload;
      state.user = user;
      state.token = token;
      state.isAuthenticated = true;
      localStorage.setItem("auth", JSON.stringify({ user, token, isAuthenticated: true }));
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem("auth");
    },
  },
});

export const { login, logout } = authSlice.actions;
// Selector pour récupérer l'utilisateur courant
export const selectUser = (state) => state.auth.user;

export default authSlice.reducer;
