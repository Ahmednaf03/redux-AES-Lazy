import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { deleteAppointment, updateAppointmentStatus } from '../features/appointmentsSlice';
import styled from 'styled-components';

const ListContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 20px;
`;

const Card = styled.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid #eaeaea;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all 0.2s ease-in-out;

  &:hover {
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
    transform: translateY(-2px);
  }
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const PatientText = styled.div`
  font-size: 1.1rem;
  color: #4a5568;

  strong {
    font-weight: 700;
    color: #1a202c;
    font-size: 1.2rem;
  }
`;

const DateText = styled.div`
  font-size: 0.85rem;
  color: #718096;
  font-weight: 500;
`;

const Actions = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
`;


const StatusSelect = styled.select`
  appearance: none; 
  padding: 8px 36px 8px 16px;
  border-radius: 20px;
  font-weight: 600;
  font-size: 0.85rem;
  border: 1px solid transparent;
  cursor: pointer;
  outline: none;
  transition: all 0.2s;
  
  /* Custom SVG dropdown arrow */
  background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23333%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E");
  background-repeat: no-repeat;
  background-position: right 12px top 50%;
  background-size: 10px auto;

  /* Dynamic Colors based on status prop */
  background-color: ${props => 
    props.$status === 'Completed' ? '#d1fae5' : 
    props.$status === 'Confirmed' ? '#dbeafe' : '#fef3c7'};
  
  color: ${props => 
    props.$status === 'Completed' ? '#065f46' : 
    props.$status === 'Confirmed' ? '#1e40af' : '#92400e'};
  
  border-color: ${props => 
    props.$status === 'Completed' ? '#a7f3d0' : 
    props.$status === 'Confirmed' ? '#bfdbfe' : '#fde68a'};

  &:focus {
    box-shadow: 0 0 0 2px rgba(0,0,0,0.1);
  }

  /* ADD THIS: Forces the dropdown menu options to be white with dark text */
  option {
    background-color: #ffffff;
    color: #1a202c;
  }
`;

const DeleteBtn = styled.button`
  padding: 8px 16px;
  border-radius: 8px;
  border: none;
  background: #fee2e2;
  color: #b91c1c;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, transform 0.1s;

  &:hover {
    background: #fca5a5;
  }
  
  &:active {
    transform: scale(0.95);
  }
`;

const EmptyState = styled.p`
  text-align: center;
  color: #a0aec0;
  font-style: italic;
  margin-top: 40px;
`;

const AppointmentList = () => {
  const appointments = useSelector((state) => state.appointments);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Appointments</h2>
      
      {appointments.length === 0 ? (
        <EmptyState>No appointments scheduled yet.</EmptyState>
      ) : (
        <ListContainer>
          {appointments.map((app) => (
            <Card key={app.id}>
              
              <Info>
                <PatientText>
                  <strong>{app.patientName}</strong> with {app.doctorName}
                </PatientText>
                <DateText>
                  {new Date(app.dateTime).toLocaleString([], {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </DateText>
              </Info>
              
              <Actions>
                <StatusSelect 
                  $status={app.status}
                  value={app.status} 
                  onChange={(e) => dispatch(updateAppointmentStatus({ id: app.id, status: e.target.value }))}
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Completed">Completed</option>
                </StatusSelect>

                <DeleteBtn onClick={() => dispatch(deleteAppointment(app.id))}>
                  Delete
                </DeleteBtn>
              </Actions>

            </Card>
          ))}
        </ListContainer>
      )}
    </div>
  );
};

export default AppointmentList;