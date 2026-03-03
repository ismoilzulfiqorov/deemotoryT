import { Student, Floor, AdminUser } from './types';

export const MOCK_FLOORS: Floor[] = [
  { id: 1, name: "1st Floor", genderAssignment: "Male", capacity: 40 },
  { id: 2, name: "2nd Floor", genderAssignment: "Male", capacity: 40 },
  { id: 3, name: "3rd Floor", genderAssignment: "Female", capacity: 35 },
  { id: 4, name: "4th Floor", genderAssignment: "Female", capacity: 35 },
];

export const MOCK_STUDENTS: Student[] = [
  { id: "1", fio: "John Doe", phone: "+1234567890", floorId: 1, roomNumber: "101", gender: "Male", status: "active" },
  { id: "2", fio: "Jane Smith", phone: "+1234567891", floorId: 3, roomNumber: "305", gender: "Female", status: "active" },
  { id: "3", fio: "Alex Johnson", phone: "+1234567892", floorId: 2, roomNumber: "210", gender: "Male", status: "active" },
  { id: "4", fio: "Maria Garcia", phone: "+1234567893", floorId: 4, roomNumber: "402", gender: "Female", status: "active" },
];

export const MOCK_ADMIN: AdminUser = {
  id: "admin-1",
  email: "admin@dormitrack.com",
  fio: "Head Administrator",
  role: "SuperAdmin"
};