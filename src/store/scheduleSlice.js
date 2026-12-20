import { createSlice } from '@reduxjs/toolkit';

const scheduleSlice = createSlice({
  name: 'schedule',
  initialState: {
    filter: 'all', // 'all' | 'morning' | 'afternoon'
  },
  reducers: {
    setScheduleFilter(state, action) {
      state.filter = action.payload;
    },
  },
});

export const { setScheduleFilter } = scheduleSlice.actions;

export default scheduleSlice.reducer;
