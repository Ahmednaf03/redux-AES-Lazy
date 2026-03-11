import { createSlice } from '@reduxjs/toolkit'; 

const appointmentsSlice = createSlice({
  name: 'appointments',
  initialState: [],
  reducers: {
    addAppointment: (state, action) => {
      state.push(action.payload); 
      console.log("Added appointment:", action.payload);
    },
    updateAppointmentStatus: (state, action) => {
      const { id, status } = action.payload;
      const existingAppointment = state.find(app => app.id === id);
      if (existingAppointment) {
        existingAppointment.status = status; 
      }
      console.log("updated state :", action.payload);
      
    },
    deleteAppointment: (state, action) => {
      return state.filter(app => app.id !== action.payload); 
    },
  },
});

// export the auto-generated action creators and the reducer
export const { addAppointment, updateAppointmentStatus, deleteAppointment } = appointmentsSlice.actions;



export default appointmentsSlice.reducer;