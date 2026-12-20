import { configureStore } from '@reduxjs/toolkit';
import rsvpReducer from './rsvpSlice';
import scheduleReducer from './scheduleSlice';

export const store = configureStore({
  reducer: {
    rsvp: rsvpReducer,
    schedule: scheduleReducer,
  },
});
