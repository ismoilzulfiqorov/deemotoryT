export type Gender = 'Erkak' | 'Ayol';

export type StudentStatus = 'faol' | 'ketgan';

export type AttendanceStatus = 'Kelgan' | 'Sababsiz kelmagan' | 'Ariza bilan kelmagan';

export interface Student {
  id: string;
  fio: string;
  phone: string;
  floorId: number;
  roomNumber: string;
  gender: Gender;
  status: StudentStatus;
}

export interface Floor {
  id: number;
  name: string;
  genderAssignment: Gender | 'Aralash';
  capacity: number;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string;
  status: AttendanceStatus;
}

export interface AdminUser {
  id: string;
  email: string;
  fio: string;
  role: 'SuperAdmin' | 'Admin';
}
