import { z } from 'zod';

export const appointmentSchema = z.object({
  id: z.string().optional(),
  patientName: z.string().min(2, "Patient name should be at least 2 characters long"),
  doctorName: z.string().min(2, "Doctor name should be at least 2 characters long"),
  dateTime: z.string().min(1, "Date and time are required"),
  status: z.enum(['Pending', 'Confirmed', 'Completed']), // 
});