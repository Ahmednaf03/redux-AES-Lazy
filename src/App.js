import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import AppointmentList from './components/AppointmentList';
import AddAppointmentForm from './components/AddAppointmentForm';
import DoctorOverview from './components/DoctorOverview';
import styled from 'styled-components';

// Allows full width for the sticky navbar and a nice background color
const AppWrapper = styled.div`
  font-family: sans-serif;
  min-height: 100vh;
  background-color: #f7fafc; 
  margin: 0;
  padding: 0;
`;

// Constrains only the pages/forms to the center
const MainContent = styled.div`
  padding: 40px 20px;
  max-width: 800px;
  margin: 0 auto;
`;

function App() {
  return (
    <Router>
      <AppWrapper>
        <Toaster position="top-center" reverseOrder={false} />
        <Navbar />
        <MainContent>
          <Routes>
            <Route path="/" element={<AppointmentList />} />
            <Route path="/add" element={<AddAppointmentForm />} />
            <Route path="/overview" element={<DoctorOverview />} />
          </Routes>
        </MainContent>
      </AppWrapper>
    </Router>
  );
}

export default App;