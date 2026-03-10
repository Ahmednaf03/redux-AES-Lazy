import { configureStore } from '@reduxjs/toolkit'; 
import appointmentsReducer from '../features/appointmentsSlice';
import doctorReducer from '../features/doctorSlice';

// create the store and combine the reducers
export const store = configureStore({
  reducer: {
    appointments: appointmentsReducer,
    doctor: doctorReducer,
  },
});