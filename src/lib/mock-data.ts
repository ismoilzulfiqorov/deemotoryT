import { Student, Floor, AdminUser } from './types';

export const MOCK_FLOORS: Floor[] = [
  { id: 1, name: "1-qavat", genderAssignment: "Erkak", capacity: 40 },
  { id: 2, name: "2-qavat", genderAssignment: "Erkak", capacity: 40 },
  { id: 3, name: "3-qavat", genderAssignment: "Erkak", capacity: 35 },
  { id: 4, name: "4-qavat", genderAssignment: "Erkak", capacity: 35 },
];

export const MOCK_STUDENTS: Student[] = [
  { id: "1", fio: "Anvar Karimov", phone: "+998901234567", floorId: 1, roomNumber: "101", gender: "Erkak", status: "faol" },
  { id: "2", fio: "Laylo Sabirova", phone: "+998912345678", floorId: 3, roomNumber: "305", gender: "Ayol", status: "faol" },
  { id: "3", fio: "Jasur Jumaboyev", phone: "+998934567890", floorId: 2, roomNumber: "210", gender: "Erkak", status: "faol" },
  { id: "4", fio: "Madina Aliyeva", phone: "+998945678901", floorId: 4, roomNumber: "402", gender: "Ayol", status: "faol" },
];

export const MOCK_ADMIN: AdminUser = {
  id: "admin-1",
  email: "admin@dormitrack.uz",
  fio: "Bosh administrator",
  role: "SuperAdmin"
};
