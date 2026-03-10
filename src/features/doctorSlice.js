import { createSlice } from '@reduxjs/toolkit';

const doctorSlice = createSlice({
  name: 'doctor',
  initialState: {
    name: "Dr. John",
  },
  reducers: {},
});

export default doctorSlice.reducer;