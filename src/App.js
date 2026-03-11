import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import styled from 'styled-components';
import AddAppointmentForm from './components/AddAppointmentForm';
import AppointmentList from './components/AppointmentList';
import DoctorOverview from './components/DoctorOverview';

// Import your new custom skeletons
import { FormSkeleton, ListSkeleton, OverviewSkeleton } from './components/skeletons/Skeletons';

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

// Lazy Loaded Components
// const DoctorOverview = lazy(() => import('./components/DoctorOverview'));
// const AddAppointmentForm = lazy(() => import('./components/AddAppointmentForm'));
// const AppointmentList = lazy(() => import('./components/AppointmentList'));

function App() {

  
  // return (
  //   <Router>
  //     <AppWrapper>
  //       <Toaster position="top-center" reverseOrder={false} />
  //       <Navbar />
  //       <MainContent>
  //         <Routes>
            
  //           {/* Individual Suspense Wrappers for tailored loading states */}
  //           <Route 
  //             path="/" 
  //             element={
  //               <Suspense fallback={<ListSkeleton count={3} />}>
  //                 <AppointmentList />
  //               </Suspense>
  //             } 
  //           />
            
  //           <Route 
  //             path="/add" 
  //             element={
  //               <Suspense fallback={<FormSkeleton />}>
  //                 <AddAppointmentForm />
  //               </Suspense>
  //             } 
  //           />
            
  //           <Route 
  //             path="/overview" 
  //             element={
  //               <Suspense fallback={<OverviewSkeleton count={3} />}>
  //                 <DoctorOverview />
  //               </Suspense>
  //             } 
  //           />

  //         </Routes>
  //       </MainContent>
  //     </AppWrapper>
  //   </Router>
  // );

 return (
  <Router>
      <AppWrapper>
        <Toaster position="top-center" reverseOrder={false} />
        <Navbar />
        <MainContent>
          <Routes>
            
            {/* Standard routes without Suspense wrappers */}
            <Route 
              path="/" 
              element={<AppointmentList />} 
            />
            
            <Route 
              path="/add" 
              element={<AddAppointmentForm />} 
            />
            
            <Route 
              path="/overview" 
              element={<DoctorOverview />} 
            />

          </Routes>
        </MainContent>
      </AppWrapper>
    </Router>
  );
}

export default App;