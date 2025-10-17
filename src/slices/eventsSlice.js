// src/slices/eventsSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:3000/events";

// === 1. Fetch all events ===
export const fetchEvents = createAsyncThunk("events/fetchEvents", async () => {
  const response = await axios.get(API_URL);
  return response.data;
});

// === 2. Add new event (Admin / Investisseur) ===
export const addEvent = createAsyncThunk("events/addEvent", async (newEvent) => {
  const response = await axios.post(API_URL, newEvent);
  return response.data;
});

// === 3. Participate in event (User) ===
export const participateToEvent = createAsyncThunk(
  "events/participateToEvent",
  async ({ eventId, userId }) => {
    const res = await axios.get(`${API_URL}/${eventId}`);
    const event = res.data;

    // éviter doublons
    if (!event.participants.includes(userId)) {
      const updatedEvent = {
        ...event,
        participants: [...event.participants, userId],
      };
      const response = await axios.put(`${API_URL}/${eventId}`, updatedEvent);
      return response.data;
    }
    return event;
  }
);

const eventsSlice = createSlice({
  name: "events",
  initialState: {
    list: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // --- FETCH ---
      .addCase(fetchEvents.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchEvents.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = action.payload;
      })
      .addCase(fetchEvents.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })

      // --- ADD EVENT ---
      .addCase(addEvent.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })

      // --- PARTICIPATE ---
      .addCase(participateToEvent.fulfilled, (state, action) => {
        const updatedEvent = action.payload;
        const index = state.list.findIndex((e) => e.id === updatedEvent.id);
        if (index !== -1) state.list[index] = updatedEvent;
      });
  },
});

export default eventsSlice.reducer;




