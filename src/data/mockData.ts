/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Student,
  Teacher,
  ClassRoom,
  Subject,
  AttendanceRecord,
  ExamResult,
  FeePayment,
  HomeworkAssignment,
  TimetableSlot,
  LibraryBook,
  HostelRoom,
  SchoolAnnouncement,
  SchoolSettings,
  SchoolActivityLog
} from '../types';

export const initialClasses: ClassRoom[] = [
  { id: 'g10', name: 'Grade 10', streams: ['A', 'B'], fees: 1500 },
  { id: 'g11', name: 'Grade 11', streams: ['A', 'B'], fees: 1650 },
  { id: 'g12', name: 'Grade 12', streams: ['A', 'B'], fees: 1800 }
];

export const initialSubjects: Subject[] = [
  { id: 'math', name: 'Mathematics', code: 'MTH101' },
  { id: 'eng', name: 'English Language', code: 'ENG101' },
  { id: 'phy', name: 'Physics', code: 'PHY101' },
  { id: 'chem', name: 'Chemistry', code: 'CHM101' },
  { id: 'bio', name: 'Biology', code: 'BIO101' },
  { id: 'hist', name: 'History', code: 'HST101' }
];

export const initialStudents: Student[] = [
  {
    id: 'STU2026001',
    name: 'Liam S. Vance',
    admissionNo: 'STU2026001',
    classId: 'g12',
    stream: 'A',
    parentName: 'Sarah Vance',
    parentEmail: 'vances@gmail.com',
    parentPhone: '+1 (555) 0192',
    medicalInfo: 'Peanut allergy, minor asthma',
    photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80',
    status: 'active',
    attendanceRate: 94.5,
    gpa: 3.82,
    balance: 450
  },
  {
    id: 'STU2026002',
    name: 'Sophia A. Sterling',
    admissionNo: 'STU2026002',
    classId: 'g12',
    stream: 'B',
    parentName: 'Marcus Sterling',
    parentEmail: 'm.sterling@gmail.com',
    parentPhone: '+1 (555) 0214',
    medicalInfo: 'None',
    photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    status: 'active',
    attendanceRate: 98.2,
    gpa: 4.0,
    balance: 0
  },
  {
    id: 'STU2026003',
    name: 'Marcus Brody Jr.',
    admissionNo: 'STU2026003',
    classId: 'g11',
    stream: 'A',
    parentName: 'Marcus Brody Sr.',
    parentEmail: 'brody.sr@gmail.com',
    parentPhone: '+1 (555) 0391',
    medicalInfo: 'Carries EpiPen',
    photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80',
    status: 'active',
    attendanceRate: 89.1,
    gpa: 3.15,
    balance: 1650
  },
  {
    id: 'STU2026004',
    name: 'Chloe L. Diaz',
    admissionNo: 'STU2026004',
    classId: 'g11',
    stream: 'B',
    parentName: 'Elena Diaz',
    parentEmail: 'elena.diaz@outlook.com',
    parentPhone: '+1 (555) 0412',
    medicalInfo: 'Penicillin allergy',
    photoUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
    status: 'active',
    attendanceRate: 91.8,
    gpa: 2.95,
    balance: 800
  },
  {
    id: 'STU2026005',
    name: 'Ethan M. Hunt',
    admissionNo: 'STU2026005',
    classId: 'g10',
    stream: 'A',
    parentName: 'Benjamin Hunt',
    parentEmail: 'ben.hunt@gmail.com',
    parentPhone: '+1 (555) 0915',
    medicalInfo: 'Lactose intolerant',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    status: 'active',
    attendanceRate: 95.0,
    gpa: 3.65,
    balance: 0
  }
];

export const initialTeachers: Teacher[] = [
  {
    id: 'TCH301',
    name: 'Albert Vance',
    email: 'albert.vance@school.edu',
    phone: '+1 (555) 1234',
    subjects: ['math', 'phy'],
    assignedClassId: 'g12',
    attendanceRate: 97.5,
    salary: 4500,
    status: 'active'
  },
  {
    id: 'TCH302',
    name: 'Sarah Connor',
    email: 'sarah.connor@school.edu',
    phone: '+1 (555) 5678',
    subjects: ['eng', 'hist'],
    assignedClassId: 'g11',
    attendanceRate: 95.2,
    salary: 4200,
    status: 'active'
  },
  {
    id: 'TCH303',
    name: 'Charles Xavier',
    email: 'charles.xavier@school.edu',
    phone: '+1 (555) 9012',
    subjects: ['bio', 'chem'],
    assignedClassId: 'g10',
    attendanceRate: 100.0,
    salary: 5200,
    status: 'active'
  }
];

export const initialAttendance: AttendanceRecord[] = [
  { id: 'att-01', date: '2026-06-01', targetId: 'STU2026001', targetType: 'student', status: 'present', recordedBy: 'TCH301' },
  { id: 'att-02', date: '2026-06-01', targetId: 'STU2026002', targetType: 'student', status: 'present', recordedBy: 'TCH301' },
  { id: 'att-03', date: '2026-06-01', targetId: 'STU2026003', targetType: 'student', status: 'late', recordedBy: 'TCH302' },
  { id: 'att-04', date: '2026-06-01', targetId: 'STU2026004', targetType: 'student', status: 'absent', recordedBy: 'TCH302' },
  { id: 'att-05', date: '2026-06-01', targetId: 'STU2026005', targetType: 'student', status: 'present', recordedBy: 'TCH303' },
  // Teacher attendance
  { id: 'att-t1', date: '2026-06-01', targetId: 'TCH301', targetType: 'teacher', status: 'present', recordedBy: 'PRN001' },
  { id: 'att-t2', date: '2026-06-01', targetId: 'TCH302', targetType: 'teacher', status: 'present', recordedBy: 'PRN001' },
  { id: 'att-t3', date: '2026-06-01', targetId: 'TCH303', targetType: 'teacher', status: 'present', recordedBy: 'PRN001' }
];

export const initialResults: ExamResult[] = [
  { id: 'res-01', studentId: 'STU2026001', classId: 'g12', subjectId: 'math', term: 'First Term', session: '2025/2026', continuousAssessment: 35, examScore: 50, totalScore: 85, grade: 'A', approved: true },
  { id: 'res-02', studentId: 'STU2026001', classId: 'g12', subjectId: 'eng', term: 'First Term', session: '2025/2026', continuousAssessment: 28, examScore: 44, totalScore: 72, grade: 'B', approved: true },
  { id: 'res-03', studentId: 'STU2026002', classId: 'g12', subjectId: 'math', term: 'First Term', session: '2025/2026', continuousAssessment: 40, examScore: 58, totalScore: 98, grade: 'A', approved: true },
  { id: 'res-04', studentId: 'STU2026002', classId: 'g12', subjectId: 'eng', term: 'First Term', session: '2025/2026', continuousAssessment: 38, examScore: 55, totalScore: 93, grade: 'A', approved: true },
  { id: 'res-05', studentId: 'STU2026003', classId: 'g11', subjectId: 'math', term: 'First Term', session: '2025/2026', continuousAssessment: 20, examScore: 35, totalScore: 55, grade: 'C', approved: true }
];

export const initialPayments: FeePayment[] = [
  { id: 'pay-001', studentId: 'STU2026001', amountPaid: 1050, paymentDate: '2026-05-15', method: 'card', term: 'First Term', purpose: 'Tuition Fee Payment', receiptNo: 'REC-10901', remark: 'Partial payment' },
  { id: 'pay-002', studentId: 'STU2026002', amountPaid: 1800, paymentDate: '2026-05-14', method: 'bank_transfer', term: 'First Term', purpose: 'Tuition & Development Fee', receiptNo: 'REC-10902', remark: 'Paid in full' },
  { id: 'pay-003', studentId: 'STU2026004', amountPaid: 850, paymentDate: '2026-05-20', method: 'card', term: 'First Term', purpose: 'Term Tuition', receiptNo: 'REC-10903', remark: 'Balance pending' }
];

export const initialAssignments: HomeworkAssignment[] = [
  {
    id: 'asg-01',
    title: 'Differential Calculus Exercises',
    description: 'Solve questions 1 through 15 on Chapter 4. Include full step-by-step methods.',
    classId: 'g12',
    subjectId: 'math',
    dueDate: '2026-06-05',
    submissions: [
      { studentId: 'STU2026001', studentName: 'Liam S. Vance', content: 'Calculus solutions attached. Completed through questions 1-15.', submittedAt: '2026-06-01', grade: 92, feedback: 'Excellent effort and neat mathematical logical notation.' },
      { studentId: 'STU2026002', studentName: 'Sophia A. Sterling', content: 'Calc proof sheet submitted. Full marks solution draft.', submittedAt: '2026-06-01', grade: 100, feedback: 'Flawless proofs!' }
    ]
  },
  {
    id: 'asg-02',
    title: 'The Great Gatsby Essay draft',
    description: 'Write a 1000-word critical analysis on the motif of the green light.',
    classId: 'g11',
    subjectId: 'eng',
    dueDate: '2026-06-10',
    submissions: []
  }
];

export const initialTimetable: TimetableSlot[] = [
  { id: 't-1', classId: 'g12', day: 'Monday', time: '08:30 - 09:30', subjectId: 'math', teacherId: 'TCH301' },
  { id: 't-2', classId: 'g12', day: 'Monday', time: '09:35 - 10:35', subjectId: 'phy', teacherId: 'TCH301' },
  { id: 't-3', classId: 'g12', day: 'Tuesday', time: '10:55 - 11:55', subjectId: 'eng', teacherId: 'TCH302' },
  { id: 't-4', classId: 'g11', day: 'Monday', time: '08:30 - 09:30', subjectId: 'eng', teacherId: 'TCH302' },
  { id: 't-5', classId: 'g10', day: 'Wednesday', time: '01:00 - 02:00', subjectId: 'bio', teacherId: 'TCH303' }
];

export const initialBooks: LibraryBook[] = [
  { id: 'lit-01', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', isbn: '9780743273565', copiesAvailable: 4, totalCopies: 5, borrowers: [{ studentId: 'STU2026001', studentName: 'Liam S. Vance', borrowDate: '2026-05-25', dueDate: '2026-06-08', returned: false }] },
  { id: 'sci-01', title: 'University Physics with Modern Physics', author: 'Hugh Young', isbn: '9780133969290', copiesAvailable: 2, totalCopies: 3, borrowers: [] },
  { id: 'math-01', title: 'Calculus: Early Transcendentals', author: 'James Stewart', isbn: '9781285741550', copiesAvailable: 7, totalCopies: 8, borrowers: [{ studentId: 'STU2026002', studentName: 'Sophia A. Sterling', borrowDate: '2026-05-20', dueDate: '2026-06-03', returned: false }] }
];

export const initialHostels: HostelRoom[] = [
  {
    id: 'h-boys-a',
    name: 'Nelson Mandela Block A',
    roomNo: 'A-201',
    type: 'boys',
    capacity: 4,
    beds: [
      { bedNo: 'Bed 1', studentId: 'STU2026001', studentName: 'Liam S. Vance' },
      { bedNo: 'Bed 2', studentId: 'STU2026003', studentName: 'Marcus Brody Jr.' },
      { bedNo: 'Bed 3', studentId: null, studentName: null },
      { bedNo: 'Bed 4', studentId: null, studentName: null }
    ]
  },
  {
    id: 'h-girls-a',
    name: 'Marie Curie Block B',
    roomNo: 'B-105',
    type: 'girls',
    capacity: 2,
    beds: [
      { bedNo: 'Bed 1', studentId: 'STU2026002', studentName: 'Sophia A. Sterling' },
      { bedNo: 'Bed 2', studentId: 'STU2026004', studentName: 'Chloe L. Diaz' }
    ]
  }
];

export const initialAnnouncements: SchoolAnnouncement[] = [
  { id: 'ann-1', title: 'Second Term Examination Schedule', content: 'The comprehensive timetable for the Second Term academic examination has been finalized. Final exams begin June 15th. Verify your clearance certificates.', targetAudience: 'all', date: '2026-05-28', senderName: 'Principal\'s Office' },
  { id: 'ann-2', title: 'Annual Inter-House Sports Festival', content: 'Our highly anticipated Sports Festival will trigger this Friday. Wear house colors and join the student athletics opening march. Parents are warmly welcome.', targetAudience: 'all', date: '2026-05-30', senderName: 'Director of Athletics' },
  { id: 'ann-3', title: 'Outstanding Tuition Clearance Reminder', content: 'Parents are requested to settle outstanding tuition fees before our final assessments start next week. Custom partial payment plans can be approved at the bursary.', targetAudience: 'parents', date: '2026-06-01', senderName: 'Bursar Department' }
];

export const initialSettings: SchoolSettings = {
  schoolName: 'Zoom Academy',
  logoUrl: '🏆',
  currentSession: '2025/2026',
  currentTerm: 'Second Term',
  currency: '₦',
  address: 'No 36 Alhajin Yara plaza Tashan Dukku Gombe state.',
  developer: 'Abubkar sinfas',
  developerPhone: '08130142154'
};

export const initialActivities: SchoolActivityLog[] = [
  { id: 'act-01', category: 'management', description: 'Student Liam Vance added to Class Grade 12 Stream A', timestamp: '2026-05-25 08:30 AM', actorName: 'Super Admin' },
  { id: 'act-02', category: 'finance', description: 'Recorded ₦1,800 full tuition payment for Sophia Sterling', timestamp: '2026-05-26 11:15 AM', actorName: 'Accountant' },
  { id: 'act-03', category: 'attendance', description: 'Daily student attendance sheet registered for Grade 12', timestamp: '2026-06-01 09:00 AM', actorName: 'Teacher Albert' },
  { id: 'act-04', category: 'academic', description: 'Approved Grade 12 Mid-Term Mathematics score ledger', timestamp: '2026-06-01 02:45 PM', actorName: 'Principal Office' }
];
