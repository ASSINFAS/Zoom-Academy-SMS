/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  UserRole,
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
  SchoolActivityLog,
  Submission,
  SchoolNotification,
  NotificationCategory,
  NotificationChannels
} from '../types';
import {
  initialClasses,
  initialSubjects,
  initialStudents,
  initialTeachers,
  initialAttendance,
  initialResults,
  initialPayments,
  initialAssignments,
  initialTimetable,
  initialBooks,
  initialHostels,
  initialAnnouncements,
  initialSettings,
  initialActivities
} from '../data/mockData';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import {
  signInWithPopup,
  GoogleAuthProvider,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User as FirebaseUser
} from 'firebase/auth';
import {
  collection,
  doc,
  setDoc,
  updateDoc,
  getDoc,
  onSnapshot
} from 'firebase/firestore';

interface SMSContextType {
  activeRole: UserRole;
  setActiveRole: (role: UserRole) => void;
  settings: SchoolSettings;
  updateSettings: (newSettings: Partial<SchoolSettings>) => void;
  classes: ClassRoom[];
  addClass: (cls: Omit<ClassRoom, 'id'>) => void;
  subjects: Subject[];
  addSubject: (subj: Omit<Subject, 'id'>) => void;
  students: Student[];
  registerStudent: (student: Omit<Student, 'id' | 'admissionNo' | 'status' | 'attendanceRate' | 'gpa' | 'balance'>) => void;
  updateStudent: (studentId: string, updated: Partial<Student>) => void;
  promoteStudents: (studentIds: string[], targetClassId: string, targetStream: string) => void;
  teachers: Teacher[];
  registerTeacher: (teacher: Omit<Teacher, 'id' | 'attendanceRate' | 'status'>) => void;
  updateTeacher: (teacherId: string, updated: Partial<Teacher>) => void;
  attendance: AttendanceRecord[];
  markAttendance: (records: Omit<AttendanceRecord, 'id'>[]) => void;
  results: ExamResult[];
  submitScore: (result: Omit<ExamResult, 'id' | 'grade' | 'approved'>) => void;
  approveResult: (resultId: string) => void;
  payments: FeePayment[];
  recordPayment: (payment: Omit<FeePayment, 'id' | 'receiptNo' | 'paymentDate'>) => void;
  assignments: HomeworkAssignment[];
  createAssignment: (asg: Omit<HomeworkAssignment, 'id' | 'submissions'>) => void;
  submitAssignment: (asgId: string, submission: Omit<Submission, 'submittedAt'>) => void;
  gradeSubmission: (asgId: string, studentId: string, grade: number, feedback: string) => void;
  timetable: TimetableSlot[];
  addTimetableSlot: (slot: Omit<TimetableSlot, 'id'>) => void;
  books: LibraryBook[];
  addBook: (book: Omit<LibraryBook, 'id' | 'borrowers' | 'copiesAvailable'>) => void;
  borrowBook: (bookId: string, studentId: string, dueDate: string) => void;
  returnBook: (bookId: string, studentId: string) => void;
  hostels: HostelRoom[];
  assignBed: (roomId: string, bedNo: string, studentId: string) => void;
  releaseBed: (roomId: string, bedNo: string) => void;
  announcements: SchoolAnnouncement[];
  addAnnouncement: (ann: Omit<SchoolAnnouncement, 'id' | 'date' | 'senderName'>) => void;
  notifications: SchoolNotification[];
  addNotification: (notif: Omit<SchoolNotification, 'id' | 'createdAt' | 'senderName' | 'senderRole' | 'status' | 'emailStatus' | 'smsStatus'> & { createdAt?: string; senderName?: string; senderRole?: UserRole; status?: 'sent' | 'draft'; emailStatus?: SchoolNotification['emailStatus']; smsStatus?: SchoolNotification['smsStatus'] }) => void;
  readNotificationIds: string[];
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  activities: SchoolActivityLog[];
  logActivity: (category: SchoolActivityLog['category'], description: string) => void;
  selectedStudentForID: Student | null;
  setSelectedStudentForID: (student: Student | null) => void;
  currentUser: FirebaseUser | null;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  dbSynced: boolean;
}

const defaultNotifications: SchoolNotification[] = [
  {
    id: 'notif-1',
    title: 'Urgent: Term Exams Clearance Certificate',
    content: 'All class supervisors and administrative directors are requested to print out clearance cards by Friday. Students with outstanding tuition fees must get direct approval from the Accounting bursary.',
    category: 'urgent',
    targetRoles: ['super_admin', 'school_owner', 'principal', 'vice_principal', 'teacher'],
    channels: { inApp: true, email: true, sms: false },
    createdAt: '2026-06-01',
    senderName: "Principal's Office",
    senderRole: 'principal',
    status: 'sent',
    emailStatus: 'sent',
    smsStatus: 'not_configured'
  },
  {
    id: 'notif-2',
    title: 'Lesson Plans Audit Deadline',
    content: 'Dear Teachers, please upload all homework and review materials for the final term tests for executive supervision. Check subject curriculums under academic configurations.',
    category: 'alert',
    targetRoles: ['teacher'],
    channels: { inApp: true, email: true, sms: false },
    createdAt: '2026-05-31',
    senderName: 'Vice Principal Academic',
    senderRole: 'vice_principal',
    status: 'sent',
    emailStatus: 'sent',
    smsStatus: 'not_configured'
  },
  {
    id: 'notif-3',
    title: 'Report Card System Maintenance',
    content: 'The primary grading engine is scheduled for custom schema maintenance on Sunday. Accountant audits and score updates will be temporarily read-only during morning intervals.',
    category: 'announcement',
    targetRoles: ['super_admin', 'school_owner', 'principal', 'vice_principal', 'teacher', 'accountant'],
    channels: { inApp: true, email: false, sms: false },
    createdAt: '2026-06-01',
    senderName: 'System Architect',
    senderRole: 'super_admin',
    status: 'sent',
    emailStatus: 'not_configured',
    smsStatus: 'not_configured'
  },
  {
    id: 'notif-4',
    title: 'Second Term Final Examination Timetable',
    content: 'Grade 12 final examinations are commencing June 15th. The full stream timetables have been updated on the Schedules panel. Study guides have been uploaded to all desks.',
    category: 'announcement',
    targetRoles: ['student', 'parent'],
    channels: { inApp: true, email: true, sms: true },
    createdAt: '2026-05-30',
    senderName: "Principal's Office",
    senderRole: 'principal',
    status: 'sent',
    emailStatus: 'sent',
    smsStatus: 'sent'
  },
  {
    id: 'notif-5',
    title: 'Guardian Consultation Portal Feature Activated',
    content: 'We are pleased to introduce the updated Guardian Portal with integrated direct notifications! Parents can now track tuition schedules, review attendance logs, and download official progress tokens directly.',
    category: 'announcement',
    targetRoles: ['parent'],
    channels: { inApp: true, email: true, sms: false },
    createdAt: '2026-05-29',
    senderName: 'School Owner Executive',
    senderRole: 'school_owner',
    status: 'sent',
    emailStatus: 'sent',
    smsStatus: 'not_configured'
  }
];

const SMSContext = createContext<SMSContextType | undefined>(undefined);

export function SMSProvider({ children }: { children: ReactNode }) {
  // Load State from LocalStorage for durable client persistence
  const [activeRole, setActiveRoleState] = useState<UserRole>(() => {
    const saved = localStorage.getItem('sms_active_role');
    return (saved as UserRole) || 'super_admin';
  });

  const [notifications, setNotifications] = useState<SchoolNotification[]>(() => {
    const saved = localStorage.getItem('sms_notifications');
    return saved ? JSON.parse(saved) : defaultNotifications;
  });

  const [readNotificationIds, setReadNotificationIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('sms_read_notification_ids');
    return saved ? JSON.parse(saved) : [];
  });

  const [settings, setSettings] = useState<SchoolSettings>(() => {
    const saved = localStorage.getItem('sms_settings');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        let updated = false;
        if (parsed.currency === '$') {
          parsed.currency = '₦';
          updated = true;
        }
        if (!parsed.schoolName || parsed.schoolName === 'Apex International Academy' || parsed.schoolName === 'Apex Academy') {
          parsed.schoolName = 'Zoom Academy';
          updated = true;
        }
        if (parsed.address !== 'No 36 Alhajin Yara plaza Tashan Dukku Gombe state.') {
          parsed.address = 'No 36 Alhajin Yara plaza Tashan Dukku Gombe state.';
          updated = true;
        }
        if (parsed.developer !== 'Abubkar sinfas') {
          parsed.developer = 'Abubkar sinfas';
          updated = true;
        }
        if (parsed.developerPhone !== '08130142154') {
          parsed.developerPhone = '08130142154';
          updated = true;
        }
        if (updated) {
          localStorage.setItem('sms_settings', JSON.stringify(parsed));
        }
        return parsed;
      } catch (e) {
        return initialSettings;
      }
    }
    return initialSettings;
  });

  const [classes, setClasses] = useState<ClassRoom[]>(() => {
    const saved = localStorage.getItem('sms_classes');
    return saved ? JSON.parse(saved) : initialClasses;
  });

  const [subjects, setSubjects] = useState<Subject[]>(() => {
    const saved = localStorage.getItem('sms_subjects');
    return saved ? JSON.parse(saved) : initialSubjects;
  });

  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('sms_students');
    return saved ? JSON.parse(saved) : initialStudents;
  });

  const [teachers, setTeachers] = useState<Teacher[]>(() => {
    const saved = localStorage.getItem('sms_teachers');
    return saved ? JSON.parse(saved) : initialTeachers;
  });

  const [attendance, setAttendance] = useState<AttendanceRecord[]>(() => {
    const saved = localStorage.getItem('sms_attendance');
    return saved ? JSON.parse(saved) : initialAttendance;
  });

  const [results, setResults] = useState<ExamResult[]>(() => {
    const saved = localStorage.getItem('sms_results');
    return saved ? JSON.parse(saved) : initialResults;
  });

  const [payments, setPayments] = useState<FeePayment[]>(() => {
    const saved = localStorage.getItem('sms_payments');
    return saved ? JSON.parse(saved) : initialPayments;
  });

  const [assignments, setAssignments] = useState<HomeworkAssignment[]>(() => {
    const saved = localStorage.getItem('sms_assignments');
    return saved ? JSON.parse(saved) : initialAssignments;
  });

  const [timetable, setTimetable] = useState<TimetableSlot[]>(() => {
    const saved = localStorage.getItem('sms_timetable');
    return saved ? JSON.parse(saved) : initialTimetable;
  });

  const [books, setBooks] = useState<LibraryBook[]>(() => {
    const saved = localStorage.getItem('sms_books');
    return saved ? JSON.parse(saved) : initialBooks;
  });

  const [hostels, setHostels] = useState<HostelRoom[]>(() => {
    const saved = localStorage.getItem('sms_hostels');
    return saved ? JSON.parse(saved) : initialHostels;
  });

  const [announcements, setAnnouncements] = useState<SchoolAnnouncement[]>(() => {
    const saved = localStorage.getItem('sms_announcements');
    return saved ? JSON.parse(saved) : initialAnnouncements;
  });

  const [activities, setActivities] = useState<SchoolActivityLog[]>(() => {
    const saved = localStorage.getItem('sms_activities');
    return saved ? JSON.parse(saved) : initialActivities;
  });

  const [selectedStudentForID, setSelectedStudentForID] = useState<Student | null>(null);

  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [dbSynced, setDbSynced] = useState<boolean>(false);

  // Monitor Google Sign-In and check User Roles
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      setCurrentUser(fbUser);
      if (fbUser) {
        setDbSynced(true);
        // Assert User Profile exists in Firestore
        try {
          const userDocRef = doc(db, 'users', fbUser.uid);
          const userDoc = await getDoc(userDocRef);
          if (!userDoc.exists()) {
            const role: UserRole = fbUser.email === 'abubakarsinfas@gmail.com' ? 'super_admin' : 'student';
            const userProfile = {
              uid: fbUser.uid,
              email: fbUser.email || '',
              name: fbUser.displayName || fbUser.email?.split('@')[0] || 'User',
              role,
              createdAt: new Date().toISOString()
            };
            await setDoc(userDocRef, userProfile);
            logActivity('management', `Created database profile for role: ${role.toUpperCase()}`);
            if (fbUser.email === 'abubakarsinfas@gmail.com') {
              setActiveRoleState('super_admin');
            }
          } else {
            const data = userDoc.data();
            if (data && data.role) {
              setActiveRoleState(data.role as UserRole);
            }
          }
        } catch (err) {
          console.error('Error verifying user profile in database:', err);
        }
      } else {
        setDbSynced(false);
      }
    });
    return () => unsubscribe();
  }, []);

  // Real-time Firestore sync listeners
  useEffect(() => {
    if (!currentUser) return;

    const unsubscribes: (() => void)[] = [];

    const syncCollection = <T extends { id: string }>(
      colName: string,
      setter: React.Dispatch<React.SetStateAction<T[]>>,
      initialDataForSeed: T[],
      operation: OperationType
    ) => {
      const q = collection(db, colName);
      const unsub = onSnapshot(
        q,
        async (snapshot) => {
          if (snapshot.empty) {
            console.log(`Seeding Firestore ${colName} with initial mock data...`);
            try {
              for (const item of initialDataForSeed) {
                await setDoc(doc(db, colName, item.id), item);
              }
              logActivity('management', `Seeded cloud collection: ${colName}`);
            } catch (err) {
              console.error(`Failed to seed ${colName}:`, err);
            }
          } else {
            const list: T[] = [];
            snapshot.forEach((docSnap) => {
              list.push(docSnap.data() as T);
            });
            setter(list);
          }
        },
        (error) => {
          try {
            handleFirestoreError(error, operation, colName);
          } catch (e) {
            console.error('Firestore listener error:', e);
          }
        }
      );
      unsubscribes.push(unsub);
    };

    syncCollection<ClassRoom>('classes', setClasses, initialClasses, OperationType.LIST);
    syncCollection<Student>('students', setStudents, initialStudents, OperationType.LIST);
    syncCollection<Teacher>('teachers', setTeachers, initialTeachers, OperationType.LIST);
    syncCollection<AttendanceRecord>('attendance', setAttendance, initialAttendance, OperationType.LIST);
    syncCollection<ExamResult>('results', setResults, initialResults, OperationType.LIST);
    syncCollection<SchoolNotification>('notifications', setNotifications, defaultNotifications, OperationType.LIST);

    // Sync settings document
    const settingsDocRef = doc(db, 'settings', 'school_settings');
    const unsubSettings = onSnapshot(
      settingsDocRef,
      async (docSnap) => {
        if (!docSnap.exists()) {
          try {
            await setDoc(settingsDocRef, settings);
          } catch (err) {
            console.error('Failed to seed settings:', err);
          }
        } else {
          setSettings(docSnap.data() as SchoolSettings);
        }
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.GET, 'settings/school_settings');
        } catch (e) {
          console.error('Settings listener error:', e);
        }
      }
    );
    unsubscribes.push(unsubSettings);

    return () => {
      unsubscribes.forEach((unsub) => unsub());
    };
  }, [currentUser]);

  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({
      prompt: 'select_account'
    });
    try {
      await signInWithPopup(auth, provider);
    } catch (err) {
      console.error('Google Sign-In failed:', err);
      logActivity('management', 'Google Sign-In failed or was cancelled.');
    }
  };

  const signOut = async () => {
    try {
      await firebaseSignOut(auth);
      logActivity('management', 'User signed out successfully.');
    } catch (err) {
      console.error('Sign-out failed:', err);
    }
  };

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('sms_active_role', activeRole);
  }, [activeRole]);

  useEffect(() => {
    localStorage.setItem('sms_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('sms_classes', JSON.stringify(classes));
  }, [classes]);

  useEffect(() => {
    localStorage.setItem('sms_subjects', JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem('sms_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('sms_teachers', JSON.stringify(teachers));
  }, [teachers]);

  useEffect(() => {
    localStorage.setItem('sms_attendance', JSON.stringify(attendance));
  }, [attendance]);

  useEffect(() => {
    localStorage.setItem('sms_results', JSON.stringify(results));
  }, [results]);

  useEffect(() => {
    localStorage.setItem('sms_payments', JSON.stringify(payments));
  }, [payments]);

  useEffect(() => {
    localStorage.setItem('sms_assignments', JSON.stringify(assignments));
  }, [assignments]);

  useEffect(() => {
    localStorage.setItem('sms_timetable', JSON.stringify(timetable));
  }, [timetable]);

  useEffect(() => {
    localStorage.setItem('sms_books', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem('sms_hostels', JSON.stringify(hostels));
  }, [hostels]);

  useEffect(() => {
    localStorage.setItem('sms_announcements', JSON.stringify(announcements));
  }, [announcements]);

  useEffect(() => {
    localStorage.setItem('sms_activities', JSON.stringify(activities));
  }, [activities]);

  useEffect(() => {
    localStorage.setItem('sms_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('sms_read_notification_ids', JSON.stringify(readNotificationIds));
  }, [readNotificationIds]);

  const setActiveRole = (role: UserRole) => {
    setActiveRoleState(role);
    logActivity('management', `Switched simulation profile to ${role.toUpperCase().replace('_', ' ')}`);
  };

  // Helper: Log administrative activity
  const logActivity = (category: SchoolActivityLog['category'], description: string) => {
    const newLog: SchoolActivityLog = {
      id: `act-${Date.now()}`,
      category,
      description,
      timestamp: new Date().toLocaleString(),
      actorName: activeRole.toUpperCase().replace('_', ' ')
    };
    setActivities(prev => [newLog, ...prev.slice(0, 99)]);
  };

  // Settings
  const updateSettings = async (newSettings: Partial<SchoolSettings>) => {
    setSettings(prev => {
      const merged = { ...prev, ...newSettings };
      if (currentUser) {
        const settingsDocRef = doc(db, 'settings', 'school_settings');
        setDoc(settingsDocRef, merged).catch(err => {
          handleFirestoreError(err, OperationType.WRITE, 'settings/school_settings');
        });
      }
      logActivity('management', 'Updated School settings profile variables.');
      return merged;
    });
  };

  // Class Management
  const addClass = async (cls: Omit<ClassRoom, 'id'>) => {
    const id = 'class_' + Date.now();
    const newClass = { ...cls, id };
    if (currentUser) {
      try {
        await setDoc(doc(db, 'classes', id), newClass);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, 'classes');
      }
    } else {
      setClasses(prev => [...prev, newClass]);
    }
    logActivity('management', `Created class profile: ${cls.name}`);
  };

  // Subject Management
  const addSubject = (subj: Omit<Subject, 'id'>) => {
    const id = 'subj_' + Date.now();
    setSubjects(prev => [...prev, { ...subj, id }]);
    logActivity('academic', `Registered new course curriculum: ${subj.name}`);
  };

  // Student Management
  const registerStudent = async (student: Omit<Student, 'id' | 'admissionNo' | 'status' | 'attendanceRate' | 'gpa' | 'balance'>) => {
    const yr = new Date().getFullYear();
    const count = students.length + 1;
    const admissionNo = `STU${yr}${(count).toString().padStart(3, '0')}`;
    const targetClass = classes.find(c => c.id === student.classId);
    
    const newStudent: Student = {
      ...student,
      id: admissionNo,
      admissionNo,
      status: 'active',
      attendanceRate: 100.0,
      gpa: 0.0,
      balance: targetClass ? targetClass.fees : 1500
    };

    if (currentUser) {
      try {
        await setDoc(doc(db, 'students', admissionNo), newStudent);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, 'students');
      }
    } else {
      setStudents(prev => [...prev, newStudent]);
    }
    logActivity('management', `Enrolled new student: ${student.name} with Admission No: ${admissionNo}`);
  };

  const updateStudent = async (studentId: string, updated: Partial<Student>) => {
    if (currentUser) {
      try {
        const studentDocRef = doc(db, 'students', studentId);
        await updateDoc(studentDocRef, updated);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `students/${studentId}`);
      }
    } else {
      setStudents(prev =>
        prev.map(s => {
          if (s.id === studentId) {
            const merged = { ...s, ...updated };
            return merged;
          }
          return s;
        })
      );
    }
    const student = students.find(s => s.id === studentId);
    logActivity('management', `Updated bio parameters of student ${student?.name || studentId}`);
  };

  const promoteStudents = (studentIds: string[], targetClassId: string, targetStream: string) => {
    const targetClass = classes.find(c => c.id === targetClassId);
    setStudents(prev =>
      prev.map(s => {
        if (studentIds.includes(s.id)) {
          const updated: Student = {
            ...s,
            classId: targetClassId,
            stream: targetStream,
            balance: s.balance + (targetClass ? targetClass.fees : 1500),
            status: 'promoted'
          };
          if (currentUser) {
            setDoc(doc(db, 'students', s.id), updated).catch(err => {
              handleFirestoreError(err, OperationType.UPDATE, `students/${s.id}`);
            });
          }
          return updated;
        }
        return s;
      })
    );
    logActivity('academic', `Promoted ${studentIds.length} students to Class ${targetClass?.name || targetClassId}`);
  };

  // Teacher Management
  const registerTeacher = async (teacher: Omit<Teacher, 'id' | 'attendanceRate' | 'status'>) => {
    const id = `TCH${Date.now().toString().slice(-3)}`;
    const newTch: Teacher = {
      ...teacher,
      id,
      attendanceRate: 100.0,
      status: 'active'
    };
    if (currentUser) {
      try {
        await setDoc(doc(db, 'teachers', id), newTch);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, 'teachers');
      }
    } else {
      setTeachers(prev => [...prev, newTch]);
    }
    logActivity('management', `Registered teacher: ${teacher.name}`);
  };

  const updateTeacher = async (teacherId: string, updated: Partial<Teacher>) => {
    if (currentUser) {
      try {
        const teacherDocRef = doc(db, 'teachers', teacherId);
        await updateDoc(teacherDocRef, updated);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `teachers/${teacherId}`);
      }
    } else {
      setTeachers(prev =>
        prev.map(t => {
          if (t.id === teacherId) {
            const merged = { ...t, ...updated };
            return merged;
          }
          return t;
        })
      );
    }
    const teacher = teachers.find(t => t.id === teacherId);
    logActivity('management', `Updated administrative parameters for Teacher ${teacher?.name || teacherId}`);
  };

  // Attendance System
  const markAttendance = async (records: Omit<AttendanceRecord, 'id'>[]) => {
    const marked = records.map((r, idx) => ({
      ...r,
      id: `att-${Date.now()}-${idx}`
    }));
    if (currentUser) {
      try {
        for (const record of marked) {
          await setDoc(doc(db, 'attendance', record.id), record);
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, 'attendance');
      }
    } else {
      setAttendance(prev => [...marked, ...prev]);
    }
    logActivity('attendance', `Registered daily attendance roll encompassing ${records.length} profiles.`);
  };

  // Grades computation according to total score Standard
  const calculateGrade = (total: number): string => {
    if (total >= 85) return 'A';
    if (total >= 70) return 'B';
    if (total >= 50) return 'C';
    if (total >= 40) return 'D';
    return 'F';
  };

  // Results Management
  const submitScore = async (score: Omit<ExamResult, 'id' | 'grade' | 'approved'>) => {
    const id = `res_${Date.now()}`;
    const totalScore = (score.continuousAssessment || 0) + (score.examScore || 0);
    const grade = calculateGrade(totalScore);

    const newResult: ExamResult = {
      ...score,
      id,
      totalScore,
      grade,
      approved: false
    };

    if (currentUser) {
      try {
        await setDoc(doc(db, 'results', id), newResult);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, 'results');
      }
    } else {
      setResults(prev => [newResult, ...prev]);
    }
    logActivity('academic', `Uploaded exam score details for Student ID ${score.studentId}.`);
  };

  const approveResult = async (resultId: string) => {
    if (currentUser) {
      try {
        const resultDocRef = doc(db, 'results', resultId);
        await updateDoc(resultDocRef, { approved: true });
        
        // Recalculate GPA
        const updatedResults = results.map(r => r.id === resultId ? { ...r, approved: true } : r);
        const r = results.find(x => x.id === resultId);
        if (r) {
          const studResults = updatedResults.filter(x => x.studentId === r.studentId && x.approved);
          if (studResults.length > 0) {
            const sumGpa = studResults.reduce((acc, curr) => {
              let pts = 0;
              if (curr.grade === 'A') pts = 4.0;
              else if (curr.grade === 'B') pts = 3.0;
              else if (curr.grade === 'C') pts = 2.0;
              else if (curr.grade === 'D') pts = 1.0;
              return acc + pts;
            }, 0);
            const newGpa = parseFloat((sumGpa / studResults.length).toFixed(2));
            const studentDocRef = doc(db, 'students', r.studentId);
            await updateDoc(studentDocRef, { gpa: newGpa });
          }
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `results/${resultId}`);
      }
    } else {
      setResults(prev =>
        prev.map(r => {
          if (r.id === resultId) {
            const updated = { ...r, approved: true };
            // After approval, dynamically recalculate student GPA for that student if multiple grades exist.
            const studResults = results.map(x => x.id === resultId ? updated : x).filter(x => x.studentId === r.studentId && x.approved);
            if (studResults.length > 0) {
              const sumGpa = studResults.reduce((acc, curr) => {
                let pts = 0;
                if (curr.grade === 'A') pts = 4.0;
                else if (curr.grade === 'B') pts = 3.0;
                else if (curr.grade === 'C') pts = 2.0;
                else if (curr.grade === 'D') pts = 1.0;
                return acc + pts;
              }, 0);
              const newGpa = parseFloat((sumGpa / studResults.length).toFixed(2));
              setStudents(st => st.map(s => s.id === r.studentId ? { ...s, gpa: newGpa } : s));
            }
            return updated;
          }
          return r;
        })
      );
    }
    logActivity('academic', `Approved examination result token: ${resultId}`);
  };

  // Fees Management
  const recordPayment = (payment: Omit<FeePayment, 'id' | 'receiptNo' | 'paymentDate'>) => {
    const nextReceipt = `REC-${Math.floor(10000 + Math.random() * 90000)}`;
    const paymentDate = new Date().toISOString().split('T')[0];
    const id = `pay_${Date.now()}`;

    const newPay: FeePayment = {
      ...payment,
      id,
      paymentDate,
      receiptNo: nextReceipt
    };

    setPayments(prev => [newPay, ...prev]);
    setStudents(prev =>
      prev.map(s => {
        if (s.id === payment.studentId) {
          const updatedBalance = Math.max(0, s.balance - payment.amountPaid);
          return { ...s, balance: updatedBalance };
        }
        return s;
      })
    );

    logActivity('finance', `Registered fee payment of ${settings.currency}${payment.amountPaid} for Student ID ${payment.studentId}.`);
  };

  // Homework Management
  const createAssignment = (asg: Omit<HomeworkAssignment, 'id' | 'submissions'>) => {
    const id = `asg-${Date.now()}`;
    const newAsg: HomeworkAssignment = {
      ...asg,
      id,
      submissions: []
    };
    setAssignments(prev => [newAsg, ...prev]);
    logActivity('academic', `Issued classroom homework assignment: ${asg.title}`);
  };

  const submitAssignment = (asgId: string, sub: Omit<Submission, 'submittedAt'>) => {
    setAssignments(prev =>
      prev.map(a => {
        if (a.id === asgId) {
          const newSub: Submission = {
            ...sub,
            submittedAt: new Date().toISOString().split('T')[0]
          };
          return {
            ...a,
            submissions: [...a.submissions.filter(x => x.studentId !== sub.studentId), newSub]
          };
        }
        return a;
      })
    );
    logActivity('academic', `Submitting homework assignment draft from Student ${sub.studentName}`);
  };

  const gradeSubmission = (asgId: string, studentId: string, grade: number, feedback: string) => {
    setAssignments(prev =>
      prev.map(a => {
        if (a.id === asgId) {
          return {
            ...a,
            submissions: a.submissions.map(s => {
              if (s.studentId === studentId) {
                return { ...s, grade, feedback };
              }
              return s;
            })
          };
        }
        return a;
      })
    );
    logActivity('academic', `Graded homework submission of Student ID ${studentId}. Score: ${grade}`);
  };

  // Timetable Slot Adding
  const addTimetableSlot = (slot: Omit<TimetableSlot, 'id'>) => {
    const id = `t-${Date.now()}`;
    setTimetable(prev => [...prev, { ...slot, id }]);
    logActivity('management', `Updated schedule profile mapping.`);
  };

  // Library Management
  const addBook = (book: Omit<LibraryBook, 'id' | 'borrowers' | 'copiesAvailable'>) => {
    const id = `book-${Date.now()}`;
    const newBook: LibraryBook = {
      ...book,
      id,
      copiesAvailable: book.totalCopies,
      borrowers: []
    };
    setBooks(prev => [...prev, newBook]);
    logActivity('management', `Cataloged library book: ${book.title}`);
  };

  const borrowBook = (bookId: string, studentId: string, dueDate: string) => {
    const student = students.find(s => s.id === studentId);
    if (!student) return;

    setBooks(prev =>
      prev.map(b => {
        if (b.id === bookId && b.copiesAvailable > 0) {
          const updatedBorrowers = [
            ...b.borrowers,
            {
              studentId,
              studentName: student.name,
              borrowDate: new Date().toISOString().split('T')[0],
              dueDate,
              returned: false
            }
          ];
          return {
            ...b,
            copiesAvailable: b.copiesAvailable - 1,
            borrowers: updatedBorrowers
          };
        }
        return b;
      })
    );
    logActivity('management', `Lent Library Book ${bookId} to student ${student.name}`);
  };

  const returnBook = (bookId: string, studentId: string) => {
    setBooks(prev =>
      prev.map(b => {
        if (b.id === bookId) {
          const borrowersMap = b.borrowers.map(x => {
            if (x.studentId === studentId && !x.returned) {
              return { ...x, returned: true };
            }
            return x;
          });
          const activeBorrow = b.borrowers.find(x => x.studentId === studentId && !x.returned);
          return {
            ...b,
            copiesAvailable: activeBorrow ? b.copiesAvailable + 1 : b.copiesAvailable,
            borrowers: borrowersMap
          };
        }
        return b;
      })
    );
    logActivity('management', `Received returned library book item: ${bookId}`);
  };

  // Hostel Management
  const assignBed = (roomId: string, bedNo: string, studentId: string) => {
    const student = students.find(s => s.id === studentId);
    if (!student) return;

    setHostels(prev =>
      prev.map(h => {
        if (h.id === roomId) {
          return {
            ...h,
            beds: h.beds.map(b => {
              if (b.bedNo === bedNo) {
                return { bedNo, studentId, studentName: student.name };
              }
              return b;
            })
          };
        }
        return h;
      })
    );
    logActivity('management', `Allocated hostel bed ${bedNo} in ${roomId} to Student ${student.name}`);
  };

  const releaseBed = (roomId: string, bedNo: string) => {
    setHostels(prev =>
      prev.map(h => {
        if (h.id === roomId) {
          return {
            ...h,
            beds: h.beds.map(b => {
              if (b.bedNo === bedNo) {
                return { bedNo, studentId: null, studentName: null };
              }
              return b;
            })
          };
        }
        return h;
      })
    );
    logActivity('management', `Vacated hostel bed allocation ${bedNo} in ${roomId}`);
  };

  // Communication System
  const addAnnouncement = (ann: Omit<SchoolAnnouncement, 'id' | 'date' | 'senderName'>) => {
    const id = `ann-${Date.now()}`;
    const newAnn: SchoolAnnouncement = {
      ...ann,
      id,
      date: new Date().toISOString().split('T')[0],
      senderName: activeRole.toUpperCase().replace('_', ' ')
    };
    setAnnouncements(prev => [newAnn, ...prev]);
    logActivity('management', `Broadcasted school-wide public notice: ${ann.title}`);
  };

  const addNotification = async (notif: Omit<SchoolNotification, 'id' | 'createdAt' | 'senderName' | 'senderRole' | 'status' | 'emailStatus' | 'smsStatus'> & { createdAt?: string; senderName?: string; senderRole?: UserRole; status?: 'sent' | 'draft'; emailStatus?: SchoolNotification['emailStatus']; smsStatus?: SchoolNotification['smsStatus'] }) => {
    const id = `notif-${Date.now()}`;
    const newNotif: SchoolNotification = {
      ...notif,
      id,
      createdAt: notif.createdAt || new Date().toISOString().split('T')[0],
      senderName: notif.senderName || activeRole.toUpperCase().replace('_', ' '),
      senderRole: notif.senderRole || activeRole,
      status: notif.status || 'sent',
      emailStatus: notif.emailStatus || (notif.channels.email ? 'sent' : 'not_configured'),
      smsStatus: notif.smsStatus || (notif.channels.sms ? 'sent' : 'not_configured')
    };
    if (currentUser) {
      try {
        await setDoc(doc(db, 'notifications', id), newNotif);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, 'notifications');
      }
    } else {
      setNotifications(prev => [newNotif, ...prev]);
    }
    logActivity('management', `Sent targeted notification broadcast: ${notif.title}`);
  };

  const markNotificationAsRead = (id: string) => {
    setReadNotificationIds(prev => prev.includes(id) ? prev : [...prev, id]);
  };

  const markAllNotificationsAsRead = () => {
    const matchIds = notifications
      .filter(n => n.targetRoles === 'all' || n.targetRoles.includes(activeRole))
      .map(n => n.id);
    setReadNotificationIds(prev => {
      const merged = new Set([...prev, ...matchIds]);
      return Array.from(merged);
    });
  };

  return (
    <SMSContext.Provider
      value={{
        activeRole,
        setActiveRole,
        settings,
        updateSettings,
        classes,
        addClass,
        subjects,
        addSubject,
        students,
        registerStudent,
        updateStudent,
        promoteStudents,
        teachers,
        registerTeacher,
        updateTeacher,
        attendance,
        markAttendance,
        results,
        submitScore,
        approveResult,
        payments,
        recordPayment,
        assignments,
        createAssignment,
        submitAssignment,
        gradeSubmission,
        timetable,
        addTimetableSlot,
        books,
        addBook,
        borrowBook,
        returnBook,
        hostels,
        assignBed,
        releaseBed,
        announcements,
        addAnnouncement,
        notifications,
        addNotification,
        readNotificationIds,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        activities,
        logActivity,
        selectedStudentForID,
        setSelectedStudentForID,
        currentUser,
        signInWithGoogle,
        signOut,
        dbSynced
      }}
    >
      {children}
    </SMSContext.Provider>
  );
}

export function useSMS() {
  const context = useContext(SMSContext);
  if (context === undefined) {
    throw new Error('useSMS must be used inside an SMSProvider wrapper.');
  }
  return context;
}
