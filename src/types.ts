/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole =
  | 'super_admin'
  | 'school_owner'
  | 'principal'
  | 'vice_principal'
  | 'teacher'
  | 'student'
  | 'parent'
  | 'accountant'
  | 'librarian'
  | 'hostel_manager'
  | 'staff';

export interface UserProfile {
  uid: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: string;
}

export interface Student {
  id: string; // admissionNo
  name: string;
  admissionNo: string;
  classId: string;
  stream: string;
  parentName: string;
  parentEmail: string;
  parentPhone: string;
  medicalInfo: string;
  photoUrl: string;
  status: 'active' | 'promoted' | 'transferred' | 'suspended';
  attendanceRate: number;
  gpa: number;
  balance: number;
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  phone: string;
  subjects: string[]; // Subject IDs
  assignedClassId?: string; // Form/Home class
  attendanceRate: number;
  salary: number;
  status: 'active' | 'on_leave';
}

export interface ClassRoom {
  id: string;
  name: string;
  streams: string[];
  fees: number;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
}

export interface AttendanceRecord {
  id: string;
  date: string; // YYYY-MM-DD
  targetId: string;
  targetType: 'student' | 'teacher' | 'staff';
  status: 'present' | 'absent' | 'excused' | 'late';
  recordedBy: string;
}

export interface ExamPeriod {
  id: string;
  name: string; // e.g. "Term 1 First CA", "Term 1 Final Exam"
  session: string;
  term: string;
}

export interface ExamResult {
  id: string;
  studentId: string;
  classId: string;
  subjectId: string;
  term: string; // "Term 1", "Term 2", "Term 3"
  session: string; // "2025/2026", "2026/2027"
  continuousAssessment: number; // Max 40
  examScore: number; // Max 60
  totalScore: number; // Max 100
  grade: string; // A, B, C, D, E, F
  approved: boolean;
}

export interface OutstandingBalance {
  studentId: string;
  studentName: string;
  classId: string;
  totalFees: number;
  paidAmount: number;
  balance: number;
}

export interface FeePayment {
  id: string;
  studentId: string;
  amountPaid: number;
  paymentDate: string;
  method: 'cash' | 'bank_transfer' | 'card' | 'cheque';
  term: string;
  purpose: string;
  receiptNo: string;
  remark?: string;
}

export interface HomeworkAssignment {
  id: string;
  title: string;
  description: string;
  classId: string;
  subjectId: string;
  dueDate: string;
  submissions: Submission[];
}

export interface Submission {
  studentId: string;
  studentName: string;
  content: string;
  submittedAt: string;
  grade?: number;
  feedback?: string;
}

export interface TimetableSlot {
  id: string;
  classId: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
  time: string; // "08:30 - 09:15"
  subjectId: string;
  teacherId: string;
}

export interface LibraryBook {
  id: string;
  title: string;
  author: string;
  isbn: string;
  copiesAvailable: number;
  totalCopies: number;
  borrowers: {
    studentId: string;
    studentName: string;
    borrowDate: string;
    dueDate: string;
    returned: boolean;
  }[];
}

export interface HostelRoom {
  id: string;
  name: string; // e.g., "Nelson Mandela Hall Block A"
  roomNo: string;
  type: 'boys' | 'girls';
  capacity: number;
  beds: {
    bedNo: string;
    studentId: string | null;
    studentName: string | null;
  }[];
}

export interface SchoolAnnouncement {
  id: string;
  title: string;
  content: string;
  targetAudience: 'all' | 'teachers' | 'students' | 'parents';
  date: string;
  senderName: string;
}

export type NotificationCategory = 'announcement' | 'alert' | 'urgent';

export interface NotificationChannels {
  inApp: boolean;
  email: boolean;
  sms: boolean;
}

export interface SchoolNotification {
  id: string;
  title: string;
  content: string;
  category: NotificationCategory;
  targetRoles: UserRole[] | 'all';
  channels: NotificationChannels;
  smsTemplate?: string;
  emailTemplate?: string;
  createdAt: string;
  senderName: string;
  senderRole: UserRole;
  status: 'sent' | 'draft';
  emailStatus?: 'pending' | 'sent' | 'failed' | 'not_configured';
  smsStatus?: 'pending' | 'sent' | 'failed' | 'not_configured';
}

export interface SchoolSettings {
  schoolName: string;
  logoUrl: string;
  currentSession: string;
  currentTerm: string;
  currency: string;
  address?: string;
  developer?: string;
  developerPhone?: string;
}

export interface SchoolActivityLog {
  id: string;
  category: 'academic' | 'finance' | 'attendance' | 'management';
  description: string;
  timestamp: string;
  actorName: string;
}
