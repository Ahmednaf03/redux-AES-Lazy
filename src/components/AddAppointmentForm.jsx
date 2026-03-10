import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useDispatch } from 'react-redux';
import { addAppointment } from '../features/appointmentsSlice';
import { appointmentSchema } from '../schemas/appointmentSchema';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import toast from 'react-hot-toast';

const FormContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px 0;
`;

const FormCard = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
  background: #ffffff;
  padding: 32px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid #eaeaea;
  width: 100%;
  max-width: 450px; /* Constrains the width to make it a minimal card */
`;

const Title = styled.h2`
  margin: 0 0 10px 0;
  text-align: center;
  color: #1a202c;
  font-size: 1.5rem;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-size: 0.85rem;
  font-weight: 600;
  color: #4a5568;
`;

const Input = styled.input`
  padding: 12px;
  border-radius: 8px;
  border: 1px solid ${props => props.$hasError ? '#e53e3e' : '#cbd5e0'};
  background: #f7fafc;
  font-size: 1rem;
  transition: all 0.2s;
  outline: none;

  &:focus {
    border-color: #3182ce;
    background: #ffffff;
    box-shadow: 0 0 0 1px #3182ce;
  }
`;

const Select = styled.select`
  padding: 12px;
  border-radius: 8px;
  border: 1px solid ${props => props.$hasError ? '#e53e3e' : '#cbd5e0'};
  background: #f7fafc;
  font-size: 1rem;
  transition: all 0.2s;
  outline: none;
  appearance: none;
  cursor: pointer;

  /* Custom dropdown arrow */
  background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23333%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E");
  background-repeat: no-repeat;
  background-position: right 16px top 50%;
  background-size: 10px auto;

  &:focus {
    border-color: #3182ce;
    background-color: #ffffff;
  }
`;

const SubmitButton = styled.button`
  padding: 14px;
  background: #3182ce;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, transform 0.1s;
  margin-top: 10px;

  &:hover {
    background: #2b6cb0;
  }

  &:active {
    transform: scale(0.98);
  }
`;

const AddAppointmentForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(appointmentSchema),
    defaultValues: { status: 'Pending' }
  });

  // Triggered on successful validation
  const onSubmit = (data) => {
    const newAppointment = { ...data, id: Date.now().toString() };
    dispatch(addAppointment(newAppointment));
    
    // Fire success toast
    toast.success('Appointment created successfully!');
    
    // Redirect back to list
    navigate('/');
  };

  // Triggered if Zod validation fails
  const onError = (errors) => {
    toast.error(errors[Object.keys(errors)[0]].message);
  };

  return (
    <FormContainer>
      <FormCard onSubmit={handleSubmit(onSubmit, onError)}>
        <Title>Add Appointment</Title>
        
        <FormGroup>
          <Label>Patient Name</Label>
          <Input 
            $hasError={!!errors.patientName} 
            placeholder="John Doe" 
            {...register('patientName')} 
          />
        </FormGroup>

        <FormGroup>
          <Label>Doctor Name</Label>
          <Input 
            $hasError={!!errors.doctorName} 
            placeholder="Dr. Smith" 
            {...register('doctorName')} 
          />
        </FormGroup>

        <FormGroup>
          <Label>Date & Time</Label>
          <Input 
            type="datetime-local" 
            $hasError={!!errors.dateTime} 
            {...register('dateTime')} 
          />
        </FormGroup>

        <FormGroup>
          <Label>Status</Label>
          <Select $hasError={!!errors.status} {...register('status')}>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Completed">Completed</option>
          </Select>
        </FormGroup>

        <SubmitButton type="submit">Save Appointment</SubmitButton>
      </FormCard>
    </FormContainer>
  );
};

export default AddAppointmentForm;