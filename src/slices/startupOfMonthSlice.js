// src/slices/startupOfMonthSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  startup: {
    nom: "PayFast",
    description: "Solution rapide pour paiements en ligne",
    secteur: "Paiement",
    localisation: "Casablanca, Maroc",
  },
};

const startupOfMonthSlice = createSlice({
  name: "startupOfMonth",
  initialState,
  reducers: {
    setStartupOfMonth: (state, action) => {
      state.startup = action.payload;
    },
  },
});

export const { setStartupOfMonth } = startupOfMonthSlice.actions;
export const selectStartupOfMonth = (state) => state.startupOfMonth.startup;
export default startupOfMonthSlice.reducer;

