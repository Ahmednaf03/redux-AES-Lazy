import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import styled from 'styled-components';

const OverviewContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const Title = styled.h2`
  color: #1a202c;
  margin-bottom: 0;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
  margin-top: 10px;
`;

const StatCard = styled.div`
  background: #ffffff;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid #eaeaea;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  transition: transform 0.2s ease-in-out;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
  }
`;

const DoctorName = styled.h3`
  margin: 0 0 12px 0;
  color: #2d3748;
  font-size: 1.2rem;
  font-weight: 700;
`;

const ApptCount = styled.div`
  font-size: 2.5rem;
  font-weight: 800;
  color: #3182ce;
  margin-bottom: 8px;
`;

const Subtext = styled.span`
  color: #718096;
  font-size: 0.9rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const EmptyState = styled.p`
  color: #a0aec0;
  font-style: italic;
  margin-top: 20px;
`;

const DoctorOverview = () => {
  const appointments = useSelector((state) => state.appointments);

  // Dynamically group and count appointments by doctor using useMemo for performance
  const doctorStats = useMemo(() => {
    return appointments.reduce((acc, curr) => {
      // Only count Pending or Confirmed as "upcoming" 
      if (curr.status !== 'Completed') {
        acc[curr.doctorName] = (acc[curr.doctorName] || 0) + 1;
      }
      return acc;
    }, {});
  }, [appointments]);

  const doctors = Object.entries(doctorStats);

  return (
    <OverviewContainer>
      <Title>Doctor Overview</Title>
      
      {doctors.length === 0 ? (
        <EmptyState>No upcoming appointments currently scheduled.</EmptyState>
      ) : (
        <Grid>
          {doctors.map(([name, count]) => (
            <StatCard key={name}>
              <DoctorName>{name}</DoctorName>
              <ApptCount>{count}</ApptCount>
              <Subtext>Upcoming {count === 1 ? 'Appointment' : 'Appointments'}</Subtext>
            </StatCard>
          ))}
        </Grid>
      )}
    </OverviewContainer>
  );
};

export default DoctorOverview;