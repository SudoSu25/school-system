export type UserRole = 'SUPER_ADMIN' | 'PRINCIPAL' | 'TEACHER' | 'STUDENT' | 'PARENT' | 'STAFF';

export interface UserProfile {
  id: string;
  tenantId: string;
  email: string;
  role: UserRole;
  displayName: string;
  photoURL?: string;
  uniqueStudentId?: string; // For students
}

export interface Tenant {
  id: string;
  name: string;
  domain: string;
  logo?: string;
  subscriptionTier: 'FREE' | 'PRO' | 'ENTERPRISE';
}

export interface StudentProfile extends UserProfile {
  rollNo: string;
  classId: string;
  sectionId: string;
  dateOfBirth: string;
  medicalInfo?: string;
  documents?: string[];
}

export interface TeacherProfile extends UserProfile {
  subjects: string[];
  qualification: string;
  leaveBalance: number;
}

export interface Class {
  id: string;
  tenantId: string;
  name: string;
  section: string;
  teacherId: string;
  capacity: number;
}

export interface Subject {
  id: string;
  tenantId: string;
  name: string;
  code: string;
  syllabusUrl?: string;
}

export interface Attendance {
  id: string;
  studentId: string;
  classId: string;
  date: string;
  status: 'P' | 'A' | 'L';
  markedBy: string;
}
