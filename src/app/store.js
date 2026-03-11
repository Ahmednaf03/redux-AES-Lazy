import { configureStore } from '@reduxjs/toolkit'; 
import appointmentsReducer from '../features/appointmentsSlice';
import doctorReducer from '../features/doctorSlice';
import { encryptData,decryptData } from '../utils/crypto';

// loading state from localStorage and decrypting it before initializing the store
const loadState = () => {
  try {
    const encryptedState = localStorage.getItem('secureAppointments');
    if (!encryptedState) {
      return undefined; // Let Redux use its default empty array
    }
    
    const decryptedData = decryptData(encryptedState);
    
    // If decryption succeeds, return it in the shape Redux expects
    if (decryptedData) {
      return { appointments: decryptedData };
    }
    return undefined;
  } catch (err) {
    console.error("Could not load state", err);
    return undefined;
  }
};
export const store = configureStore({
  reducer: {
    appointments: appointmentsReducer,
    doctor: doctorReducer,
  },
  preloadedState: loadState(),
});


store.subscribe(() => {
  const stateToSave = store.getState().appointments;
  console.log("before encrypt: ", stateToSave);
  const encryptedState = encryptData(stateToSave);
  console.log("after encrypt: ", encryptedState);
  
  if (encryptedState) {
    localStorage.setItem('secureAppointments', encryptedState);
  }
});