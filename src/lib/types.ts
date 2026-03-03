export type Gender = 'Male' | 'Female';

export type StudentStatus = 'active' | 'left';

export type AttendanceStatus = 'Present' | 'Absent without reason' | 'Absent with application';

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
  genderAssignment: Gender | 'Mixed';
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