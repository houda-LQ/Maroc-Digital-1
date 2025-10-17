import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import startupsReducer from "./slices/startupsSlice";
import eventsReducer from "./slices/eventsSlice";
// import startupOfMonthReducer from "./slices/startupOfMonthSlice";


export const store = configureStore({
  reducer: {
    auth: authReducer,
    startups: startupsReducer,
     events: eventsReducer,
    // startupOfMonth: startupOfMonthReducer,
  
 
  },
});
export default store;

