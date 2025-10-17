import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Action asynchrone pour récupérer les startups depuis JSON Server
export const fetchStartups = createAsyncThunk(
  "startups/fetchStartups",
  async () => {
    const res = await axios.get("http://localhost:3000/startups");
    return res.data;
  }
);

const startupsSlice = createSlice({
  name: "startups",
  initialState: {
    list: [],
    status: "idle", // idle | loading | succeeded | failed
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStartups.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchStartups.fulfilled, (state, action) => {
        state.list = action.payload;
        state.status = "succeeded";
      })
      .addCase(fetchStartups.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default startupsSlice.reducer;
