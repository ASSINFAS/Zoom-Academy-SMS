/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { useSMS, SMSProvider } from './context/SMSContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import {
  GraduationCap,
  Users,
  Compass,
  UserCheck,
  FileSpreadsheet,
  Wallet,
  BookOpen,
  CalendarDays,
  BookMarked,
  Home,
  MessageSquare,
  Volume2,
  FolderLock,
  Plus,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  Printer,
  ChevronRight,
  TrendingUp,
  MapPin,
  HelpCircle,
  DollarSign,
  Mail,
  Smartphone,
  Send,
  CheckCheck,
  Settings,
  Activity,
  Bell,
  Terminal,
  ShieldAlert
} from 'lucide-react';
import { Student, Teacher, ClassRoom, Subject, ExamResult, FeePayment, HomeworkAssignment, HostelRoom } from './types';

function SMSAppContent() {
  const {
    activeRole,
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
    books,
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
    selectedStudentForID,
    setSelectedStudentForID
  } = useSMS();

  // Navigation and State Controls
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState('all');

  // Interactive Form States
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [showAddTeacher, setShowAddTeacher] = useState(false);
  const [showAddResult, setShowAddResult] = useState(false);
  const [showRecordPayment, setShowRecordPayment] = useState(false);
  const [showAddClass, setShowAddClass] = useState(false);
  const [showAddSubject, setShowAddSubject] = useState(false);
  const [showAddAnnouncement, setShowAddAnnouncement] = useState(false);
  const [showAddAssignment, setShowAddAssignment] = useState(false);

  // Active Document Viewers
  const [activeReportCard, setActiveReportCard] = useState<Student | null>(null);
  const [activeReceipt, setActiveReceipt] = useState<FeePayment | null>(null);

  // Parent Message Thread Simulated state
  const [messageText, setMessageText] = useState('');
  const [parentMessages, setParentMessages] = useState([
    { id: 'm1', from: 'Self', to: 'Form Teacher', text: 'Hello, how is Liam progressing in Calculus?', date: '2026-06-01' }
  ]);

  // Daily Registration Sheet Local States
  const [attendanceDate, setAttendanceDate] = useState('2026-06-01');
  const [attendanceClass, setAttendanceClass] = useState('g12');
  const [markedList, setMarkedList] = useState<Record<string, 'present' | 'absent' | 'late' | 'excused'>>({});

  // Homework submission text state
  const [submissionCode, setSubmissionCode] = useState('');

  // 1. Dashboard Tab Renderer
  const renderDashboard = () => {
    const totalFees = students.reduce((acc, curr) => acc + curr.balance, 0);
    const totalPaid = payments.reduce((acc, curr) => acc + curr.amountPaid, 0);
    const activeTeachersCount = teachers.filter(t => t.status === 'active').length;

    // SVG Line/Bar Chart Computation Safely
    const monthlyData = [
      { month: 'Jan', val: 12000 },
      { month: 'Feb', val: 19000 },
      { month: 'Mar', val: 32000 },
      { month: 'Apr', val: 28000 },
      { month: 'May', val: 45000 },
      { month: 'Jun', val: 38000 }
    ];
    const maxVal = Math.max(...monthlyData.map(d => d.val));

    return (
      <div className="space-y-6 animate-fade-in" id="panel-dashboard">
        {/* Stat Cards - Bento Grid Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-zinc-200 p-5 flex flex-col justify-between shadow-xs hover:shadow-md transition-all">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">Total Enrolled</span>
                <GraduationCap className="text-emerald-600" size={18} />
              </div>
              <span className="text-3xl font-bold font-mono text-zinc-950">{students.length}</span>
            </div>
            <div className="text-[10px] text-zinc-400 font-medium mt-3">Registered student profiles</div>
          </div>

          <div className="bg-white rounded-2xl border border-zinc-200 p-5 flex flex-col justify-between shadow-xs hover:shadow-md transition-all">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">Daily Attendance</span>
                <UserCheck className="text-emerald-500" size={18} />
              </div>
              <span className="text-3xl font-bold font-mono text-zinc-950">94.2%</span>
            </div>
            <div className="text-[10px] text-emerald-600 font-semibold mt-3">Target compliance achieved</div>
          </div>

          <div className="bg-white rounded-2xl border border-zinc-200 p-5 flex flex-col justify-between shadow-xs hover:shadow-md transition-all">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">Collected Fees</span>
                <Wallet className="text-indigo-600" size={18} />
              </div>
              <span className="text-3xl font-bold font-mono text-zinc-950">{settings.currency}{totalPaid.toLocaleString()}</span>
            </div>
            <div className="text-[10px] text-zinc-400 font-medium mt-3">Outstanding balance is {settings.currency}{totalFees.toLocaleString()}</div>
          </div>

          <div className="bg-emerald-900 text-emerald-50 rounded-2xl p-5 flex flex-col justify-between shadow-md shadow-emerald-950/10 hover:shadow-lg transition-all relative overflow-hidden">
            <div className="absolute right-0 bottom-0 translate-x-3 translate-y-3 opacity-10 font-bold text-9xl select-none font-serif">🏆</div>
            <div className="z-10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-emerald-200 text-xs font-semibold uppercase tracking-wider">Faculty Count</span>
                <Users className="text-emerald-400" size={18} />
              </div>
              <span className="text-3xl font-bold font-mono text-white">{activeTeachersCount}</span>
            </div>
            <div className="text-[10px] text-emerald-200 font-semibold mt-3 z-10">Full-time active educators</div>
          </div>
        </div>

        {/* Bento Row 2: Charts and Activities */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Collection Tracker */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-zinc-200 p-6 shadow-xs flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-zinc-900 text-base">Monthly Fee Inflow</h3>
                <p className="text-[11px] text-zinc-500">Receipt value aggregated over current academic term</p>
              </div>
              <div className="flex gap-1.5 bg-zinc-100 p-1 rounded-lg">
                <span className="text-[10px] font-bold px-2 py-1 bg-white text-zinc-800 rounded-md shadow-xs">NGN</span>
                <span className="text-[10px] font-medium px-2 py-1 text-zinc-400">TERM 2</span>
              </div>
            </div>

            {/* Simulated Graphical Bar Chart */}
            <div className="h-44 flex items-end gap-3 px-2 pb-4 pt-6 border-b border-zinc-100">
              {monthlyData.map((d, index) => {
                const heightPercent = `${(d.val / maxVal) * 85}%`;
                return (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                    <div className="w-full bg-indigo-50 hover:bg-emerald-100 rounded-t-lg transition-all duration-200 relative" style={{ height: heightPercent }}>
                      <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-zinc-950 text-white text-[9px] px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-mono z-10">
                        ${d.val.toLocaleString()}
                      </div>
                    </div>
                    <span className="text-[10px] text-zinc-400 font-semibold font-mono tracking-wider">{d.month}</span>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center justify-between text-[11px] text-zinc-400 mt-3 font-semibold">
              <span>* Projected payments standard track</span>
              <span className="text-emerald-600 flex items-center gap-1"><TrendingUp size={12} /> Target achieved</span>
            </div>
          </div>

          {/* School Announcements */}
          <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-xs flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-zinc-900 text-base">Latest Notices</h3>
                <span className="text-[10px] font-bold bg-zinc-100 px-2 py-0.5 rounded-full text-zinc-500">Board</span>
              </div>
              <div className="space-y-4 max-h-[220px] overflow-y-auto pr-1">
                {announcements.slice(0, 3).map(ann => (
                  <div key={ann.id} className="border-l-2 border-emerald-500 pl-3">
                    <h4 className="text-xs font-bold text-zinc-800">{ann.title}</h4>
                    <p className="text-[10px] text-zinc-500 line-clamp-2 mt-1">{ann.content}</p>
                    <span className="text-[9px] text-zinc-400 font-mono mt-1 block">{ann.date} • {ann.senderName}</span>
                  </div>
                ))}
              </div>
            </div>
            <button
              id="dashboard-view-notices"
              onClick={() => setCurrentTab('announcements')}
              className="w-full mt-4 py-2 bg-zinc-50 hover:bg-zinc-100 rounded-xl text-xs font-semibold text-zinc-600 tracking-wide transition-colors"
            >
              Open Announcement Portal
            </button>
          </div>
        </div>

        {/* Bento Row 3: Quick Action Launchpad */}
        <div className="bg-zinc-950 rounded-2xl p-6 text-zinc-100 flex flex-col md:flex-row items-center justify-between gap-4 shadow-md shadow-zinc-900/10">
          <div>
            <h4 className="text-base font-bold text-white tracking-wide">Quick Operations Panel</h4>
            <p className="text-zinc-400 text-xs mt-1">Simulate instant registration workflow tasks in real-time</p>
          </div>
          <div className="flex flex-wrap gap-2 justify-end">
            <button
              id="dashboard-add-student"
              onClick={() => setShowAddStudent(true)}
              className="flex items-center gap-1.5 bg-zinc-820 hover:bg-zinc-800 border border-zinc-800 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide text-white transition-all cursor-pointer"
            >
              <Plus size={14} /> Student
            </button>
            <button
              id="dashboard-add-teacher"
              onClick={() => setShowAddTeacher(true)}
              className="flex items-center gap-1.5 bg-zinc-820 hover:bg-zinc-800 border border-zinc-800 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide text-white transition-all cursor-pointer"
            >
              <Plus size={14} /> Teacher
            </button>
            <button
              id="dashboard-upload-scores"
              onClick={() => {
                setCurrentTab('grades');
                setShowAddResult(true);
              }}
              className="flex items-center gap-1.5 bg-zinc-820 hover:bg-zinc-800 border border-zinc-800 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide text-white transition-all cursor-pointer"
            >
              <Plus size={14} /> Enter Grade
            </button>
            <button
              id="dashboard-generate-rc"
              onClick={() => {
                setCurrentTab('grades');
              }}
              className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 px-4 py-2.5 rounded-xl text-xs font-bold tracking-wide text-white shadow-lg shadow-emerald-950/20 transition-all cursor-pointer"
            >
              <FileSpreadsheet size={14} /> Performance Cards
            </button>
          </div>
        </div>

        {/* Bento Row 4: Recent Database Activity Stream */}
        <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-zinc-900 text-base">Security Audit Logs</h3>
              <p className="text-[11px] text-zinc-500">Traceable historical audit tracking points on the system</p>
            </div>
            <span className="text-[10px] font-mono bg-zinc-50 text-zinc-400 border border-zinc-200 px-2 py-0.5 rounded">AUTO-AUDIT</span>
          </div>
          <div className="space-y-3 divide-y divide-zinc-100">
            {activities.slice(0, 5).map(act => (
              <div key={act.id} className="pt-3 flex flex-col md:flex-row md:items-center justify-between gap-2 first:pt-0">
                <div className="flex items-start gap-3">
                  <span className={`w-1.5 h-1.5 mt-1.5 rounded-full shrink-0 ${
                    act.category === 'academic' ? 'bg-indigo-500' :
                    act.category === 'finance' ? 'bg-amber-500' :
                    act.category === 'attendance' ? 'bg-teal-500' : 'bg-zinc-400'
                  }`} />
                  <p className="text-xs font-medium text-zinc-800">{act.description}</p>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-zinc-400">
                  <span className="font-semibold bg-zinc-100 text-zinc-600 px-1.5 py-0.5 rounded font-mono uppercase">{act.actorName}</span>
                  <span className="font-mono">{act.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // 2. Student Management Tab Renderer
  const renderStudents = () => {
    const filtered = students.filter(s => {
      const matchSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchClass = classFilter === 'all' || s.classId === classFilter;
      return matchSearch && matchClass;
    });

    return (
      <div className="space-y-6 animate-fade-in" id="panel-students">
        {/* Controls block */}
        <div className="bg-white rounded-2xl border border-zinc-200 p-4 flex flex-col sm:flex-row gap-3 items-center justify-between shadow-xs">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={16} />
            <input
              id="student-search-input"
              type="text"
              placeholder="Search by name or ID..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-50 border border-zinc-250 rounded-xl py-2 pl-9 pr-4 text-xs font-medium text-zinc-800 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
            />
          </div>

          <div className="flex gap-2 w-full sm:w-auto justify-end">
            <div className="flex items-center gap-1 bg-zinc-50 border border-zinc-250 px-3 py-2 rounded-xl text-xs font-medium text-zinc-600">
              <Filter size={14} />
              <select
                id="student-class-filter"
                value={classFilter}
                onChange={e => setClassFilter(e.target.value)}
                className="bg-transparent border-none pr-3 py-0 focus:outline-none text-zinc-800 cursor-pointer font-bold"
              >
                <option value="all">All Grades</option>
                {classes.map(cls => (
                  <option key={cls.id} value={cls.id}>{cls.name}</option>
                ))}
              </select>
            </div>

            <button
              id="student-open-add-dialog"
              onClick={() => setShowAddStudent(true)}
              className="flex items-center gap-1 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-semibold tracking-wide shadow-sm"
            >
              <Plus size={14} /> Admissions Registration
            </button>
          </div>
        </div>

        {/* Database Student Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map(st => {
            const currentClass = classes.find(c => c.id === st.classId);
            return (
              <div key={st.id} className="bg-white rounded-2xl border border-zinc-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
                <div className="p-5 flex gap-4">
                  <img
                    src={st.photoUrl || 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80'}
                    alt={st.name}
                    className="w-16 h-16 rounded-xl object-cover border border-zinc-200 shrink-0"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-zinc-400 font-mono text-[9px] font-bold tracking-wider">{st.id}</span>
                      <span className={`text-[9px] font-semibold uppercase tracking-wider rounded px-1.5 py-0.5 ${
                        st.status === 'active' ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' : 'bg-amber-50 text-amber-600 border border-amber-200'
                      }`}>
                        {st.status}
                      </span>
                    </div>
                    <h4 className="font-bold text-zinc-900 text-sm leading-tight">{st.name}</h4>
                    <p className="text-[11px] text-zinc-500 leading-none">Class: <span className="font-bold text-zinc-800">{currentClass?.name || st.classId} - Stream {st.stream}</span></p>
                    <p className="text-[10px] text-zinc-400">Guardian: {st.parentName}</p>
                  </div>
                </div>

                <div className="bg-zinc-50 border-t border-zinc-150 p-4 grid grid-cols-3 gap-2 text-center text-[10px] tracking-tight">
                  <div>
                    <span className="text-zinc-400 uppercase tracking-widest block font-bold">GPA Rate</span>
                    <span className="text-zinc-900 font-mono font-bold text-xs">{st.gpa || '0.00'}</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 uppercase tracking-widest block font-bold">Attendance</span>
                    <span className="text-zinc-900 font-mono font-bold text-xs">{st.attendanceRate}%</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 uppercase tracking-widest block font-bold">Balances</span>
                    <span className={`font-mono font-bold text-xs ${st.balance > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                      {settings.currency}{st.balance}
                    </span>
                  </div>
                </div>

                <div className="p-3 bg-zinc-50/50 border-t border-zinc-150 grid grid-cols-2 gap-2 text-[10px] tracking-wide">
                  <button
                    id={`student-btn-id-${st.id}`}
                    onClick={() => setSelectedStudentForID(st)}
                    className="py-1.5 bg-zinc-100 hover:bg-zinc-200 font-bold border border-zinc-200 rounded-lg text-zinc-700 transition"
                  >
                    View ID Card
                  </button>
                  <button
                    id={`student-btn-rc-${st.id}`}
                    onClick={() => setActiveReportCard(st)}
                    className="py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg transition"
                  >
                    Report Card
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // 3. Faculty Directory Renderer
  const renderTeachers = () => {
    return (
      <div className="space-y-6 animate-fade-in" id="panel-teachers">
        <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-zinc-200 shadow-xs">
          <div>
            <h3 className="font-bold text-zinc-900 text-base">Academic Faculty List</h3>
            <p className="text-xs text-zinc-400">Total registered teachers guiding academic paths</p>
          </div>
          <button
            id="btn-add-teacher"
            onClick={() => setShowAddTeacher(true)}
            className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-sm"
          >
            Register Educator
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {teachers.map(tch => {
            const managedClass = classes.find(c => c.id === tch.assignedClassId);
            return (
              <div key={tch.id} className="bg-white rounded-2xl border border-zinc-200 overflow-hidden shadow-xs hover:shadow-md transition-all p-5 space-y-4">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-zinc-100 rounded-full border border-zinc-250 flex items-center justify-center font-bold text-zinc-700 shrink-0 select-none">
                    {tch.name.charAt(0)}{tch.name.split(' ')[1]?.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-zinc-400 font-bold">{tch.id}</span>
                      <span className="text-[9px] bg-emerald-50 text-emerald-600 border border-emerald-150 px-1.5 py-0.5 rounded font-bold uppercase">{tch.status}</span>
                    </div>
                    <h4 className="font-bold text-zinc-900 text-sm leading-tight mt-0.5">{tch.name}</h4>
                    <p className="text-[10px] text-zinc-400">{tch.email} • {tch.phone}</p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[11px] text-zinc-500 font-bold">Assigned Subject Courses:</p>
                  <div className="flex flex-wrap gap-1 leading-none">
                    {tch.subjects.map(sId => (
                      <span key={sId} className="text-[9px] bg-zinc-100 text-zinc-600 px-2 py-1 rounded font-semibold border border-zinc-200">
                        {sId.toUpperCase()}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-zinc-50 rounded-xl p-3 grid grid-cols-3 gap-2 text-center border border-zinc-150 text-[10px]">
                  <div>
                    <span className="text-zinc-400 tracking-wider block font-bold">Standard Wage</span>
                    <span className="text-zinc-800 font-bold font-mono">{settings.currency}{tch.salary}</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 tracking-wider block font-bold">Presence Ratio</span>
                    <span className="text-zinc-800 font-bold font-mono">{tch.attendanceRate}%</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 tracking-wider block font-bold">Supervising</span>
                    <span className="text-zinc-800 font-bold uppercase">{managedClass ? managedClass.name : 'None'}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // 4. Academic Layout / Classes Tab
  const renderClasses = () => {
    return (
      <div className="space-y-6 animate-fade-in" id="panel-classes">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Class layout */}
          <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-xs space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-bold text-zinc-900 text-base">Class Grades & Streams</h3>
                <p className="text-xs text-zinc-400">Layout arms, streams, and annual standard fees</p>
              </div>
              <button
                id="btn-add-classroom"
                onClick={() => setShowAddClass(true)}
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold"
              >
                <Plus size={14} className="inline mr-1" /> Class arms
              </button>
            </div>

            <div className="space-y-3">
              {classes.map(cls => (
                <div key={cls.id} className="border border-zinc-200 rounded-xl p-4 flex justify-between items-center hover:bg-zinc-50 transition">
                  <div>
                    <span className="text-slate-500 text-[10px] font-bold font-mono uppercase tracking-widest">{cls.id.toUpperCase()}</span>
                    <h4 className="font-bold text-zinc-900 text-sm">{cls.name}</h4>
                    <p className="text-[10px] text-zinc-400">Streams/Arms: <span className="font-semibold">{cls.streams.join(', ')}</span></p>
                  </div>
                  <div className="text-right">
                    <span className="text-zinc-400 text-[10px] block font-bold font-semibold uppercase">Standard Fees</span>
                    <span className="font-mono font-bold text-zinc-900 text-sm">{settings.currency}{cls.fees.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Subjects Directory */}
          <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-xs space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-bold text-zinc-900 text-base">Academic Subject Index</h3>
                <p className="text-xs text-zinc-400">Curriculums tracked for examinations and results</p>
              </div>
              <button
                id="btn-add-curr-subject"
                onClick={() => setShowAddSubject(true)}
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold"
              >
                <Plus size={14} className="inline mr-1" /> Subject Course
              </button>
            </div>

            <div className="space-y-3">
              {subjects.map(subj => (
                <div key={subj.id} className="border border-zinc-200 rounded-xl p-4 flex justify-between items-center hover:bg-zinc-50 transition">
                  <div>
                    <span className="text-zinc-600 px-2 py-0.5 rounded-full bg-zinc-100 font-bold border border-zinc-200 text-[9px] font-mono">{subj.code}</span>
                    <h4 className="font-bold text-zinc-900 text-sm mt-1">{subj.name}</h4>
                  </div>
                  <ChevronRight size={16} className="text-zinc-300" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // 5. Daily Attendance System Renderer
  const renderAttendance = () => {
    const handleRegisterClick = () => {
      // Pack current marked state and push to system logger
      const toMark = students
        .filter(s => s.classId === attendanceClass)
        .map(s => ({
          date: attendanceDate,
          targetId: s.id,
          targetType: 'student' as const,
          status: markedList[s.id] || 'present',
          recordedBy: 'SIMULATION-ADMIN'
        }));
      markAttendance(toMark);
      alert("Attendance register uploaded successfully to secure local ledger database.");
    };

    return (
      <div className="space-y-6 animate-fade-in" id="panel-attendance">
        <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-zinc-900 text-base">Roster Attendance Sheet</h3>
              <p className="text-xs text-zinc-450">Record daily status lists for students and staff rosters</p>
            </div>

            <div className="flex flex-wrap gap-2">
              <input
                id="attendance-date-picker"
                type="date"
                value={attendanceDate}
                onChange={e => setAttendanceDate(e.target.value)}
                className="bg-zinc-50 border border-zinc-250 py-1.5 px-3 rounded-lg text-xs font-semibold text-zinc-800"
              />
              <select
                id="attendance-class-picker"
                value={attendanceClass}
                onChange={e => setAttendanceClass(e.target.value)}
                className="bg-zinc-50 border border-zinc-250 py-1.5 px-3 rounded-lg text-xs font-semibold text-zinc-805 cursor-pointer font-bold"
              >
                {classes.map(cls => (
                  <option key={cls.id} value={cls.id}>{cls.name}</option>
                ))}
              </select>
              <button
                id="attendance-submit-records"
                onClick={handleRegisterClick}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-1.5 rounded-lg text-xs transition"
              >
                Verify & Submit
              </button>
            </div>
          </div>

          <div className="border border-zinc-200 rounded-xl overflow-hidden">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-zinc-50 text-zinc-400 font-mono text-[9px] uppercase tracking-wider border-b border-zinc-200">
                  <th className="p-4 font-bold">A.No / ID</th>
                  <th className="p-4 font-bold">Student Name</th>
                  <th className="p-4 font-bold text-center">Simulated Status Setup</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {students.filter(st => st.classId === attendanceClass).map(st => {
                  const activeStat = markedList[st.id] || 'present';
                  return (
                    <tr key={st.id} className="hover:bg-zinc-50">
                      <td className="p-4 font-mono font-bold text-zinc-400">{st.id}</td>
                      <td className="p-4 font-bold text-zinc-800">{st.name}</td>
                      <td className="p-4 flex gap-1 justify-center">
                        {(['present', 'absent', 'late', 'excused'] as const).map(opt => (
                          <button
                            id={`att-select-${st.id}-${opt}`}
                            key={opt}
                            onClick={() => setMarkedList(prev => ({ ...prev, [st.id]: opt }))}
                            className={`px-2.5 py-1 rounded text-[10px] font-bold border capitalize transition ${
                              activeStat === opt
                                ? 'bg-zinc-950 text-white border-zinc-950'
                                : 'bg-white text-zinc-550 border-zinc-200 hover:bg-zinc-50'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  // 6. Examination Result Panel Renderer
  const renderExamination = () => {
    const unapproved = results.filter(r => !r.approved);
    return (
      <div className="space-y-6 animate-fade-in" id="panel-grades">
        <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-zinc-200 shadow-xs">
          <div>
            <h3 className="font-bold text-zinc-900 text-base">Terminal Exams & Score Ledgers</h3>
            <p className="text-xs text-zinc-400">Record Continuous Assessment (max 40) and Exam scores (max 60)</p>
          </div>
          <button
            id="grades-open-add-dialog"
            onClick={() => setShowAddResult(true)}
            className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold"
          >
            <Plus size={14} className="inline mr-1" /> Score Entry
          </button>
        </div>

        {/* Unapproved Workflow Alert */}
        {unapproved.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-2 font-bold text-xs">
              <Clock size={16} />
              <span>Pending Results Verification Approvals ({unapproved.length})</span>
            </div>
            <div className="space-y-2 divide-y divide-amber-200/50">
              {unapproved.map(res => {
                const studObj = students.find(s => s.id === res.studentId);
                const subjObj = subjects.find(sb => sb.id === res.subjectId);
                return (
                  <div key={res.id} className="pt-2 flex justify-between items-center text-[11px] font-semibold first:pt-0">
                    <div>
                      <span>Student: <span className="font-bold text-zinc-900">{studObj?.name}</span> ({res.studentId})</span>
                      <span className="mx-2 text-zinc-400">|</span>
                      <span>Course: <span className="font-bold">{subjObj?.name}</span></span>
                      <span className="mx-2 text-zinc-400">|</span>
                      <span>CA: <span className="font-bold font-mono text-zinc-800">{res.continuousAssessment}/40</span>, Exam: <span className="font-bold font-mono text-zinc-800">{res.examScore}/60</span></span>
                    </div>
                    <button
                      id={`grades-approve-btn-${res.id}`}
                      onClick={() => approveResult(res.id)}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] px-3 py-1 rounded"
                    >
                      Verify & Approve
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Dynamic GPA Standings table */}
        <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-xs space-y-4">
          <h3 className="font-bold text-base text-zinc-900">Approved Score ledger Index</h3>
          <div className="border border-zinc-200 rounded-xl overflow-hidden">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-zinc-50 border-b border-zinc-200 text-zinc-400 text-[9px] uppercase tracking-wider font-mono">
                  <th className="p-4 font-bold">Admission/Student</th>
                  <th className="p-4 font-bold">Course</th>
                  <th className="p-4 font-bold">Session / Term</th>
                  <th className="p-4 font-bold text-center">CA (40)</th>
                  <th className="p-4 font-bold text-center">Exam (60)</th>
                  <th className="p-4 font-bold text-center">Total (100)</th>
                  <th className="p-4 font-bold text-center">Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {results.filter(r => r.approved).map(res => {
                  const studObj = students.find(s => s.id === res.studentId);
                  const subjObj = subjects.find(sb => sb.id === res.subjectId);
                  return (
                    <tr key={res.id} className="hover:bg-zinc-50">
                      <td className="p-4 font-bold text-zinc-700">
                        <div>{studObj?.name}</div>
                        <div className="text-[10px] text-zinc-400 block font-mono mt-0.5">{res.studentId}</div>
                      </td>
                      <td className="p-4 font-semibold text-zinc-850">{subjObj?.name || res.subjectId}</td>
                      <td className="p-4 text-zinc-400 font-mono font-bold">{res.session} • {res.term}</td>
                      <td className="p-4 text-center font-mono font-medium text-zinc-650">{res.continuousAssessment}</td>
                      <td className="p-4 text-center font-mono font-medium text-zinc-650">{res.examScore}</td>
                      <td className="p-4 text-center font-mono font-bold text-zinc-950">{res.totalScore}</td>
                      <td className="p-4 text-center font-bold">
                        <span className={`px-2 py-0.5 rounded text-[10px] ${
                          res.grade === 'A' ? 'bg-emerald-50 text-emerald-600' :
                          res.grade === 'B' ? 'bg-blue-50 text-blue-600' :
                          res.grade === 'C' ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'
                        }`}>
                          {res.grade}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  // 7. Finance / Fees Management Renderer
  const renderFinance = () => {
    const totalFees = students.reduce((acc, curr) => acc + curr.balance, 0);
    const totalPaid = payments.reduce((acc, curr) => acc + curr.amountPaid, 0);

    return (
      <div className="space-y-6 animate-fade-in" id="panel-fees">
        {/* Statistics row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-zinc-200">
            <span className="text-zinc-400 text-[10px] font-bold block uppercase tracking-wider">Total School Invoice Value</span>
            <span className="font-mono font-bold text-2xl text-zinc-900 block mt-1">{settings.currency}{(totalFees + totalPaid).toLocaleString()}</span>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-zinc-200">
            <span className="text-zinc-400 text-[10px] font-bold block uppercase tracking-wider">Verified Collected Inflow</span>
            <span className="font-mono font-bold text-2xl text-emerald-600 block mt-1">{settings.currency}{totalPaid.toLocaleString()}</span>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-zinc-200">
            <span className="text-zinc-400 text-[10px] font-bold block uppercase tracking-wider">Outstanding Accounts Balance</span>
            <span className="font-mono font-bold text-2xl text-rose-600 block mt-1">{settings.currency}{totalFees.toLocaleString()}</span>
          </div>
        </div>

        {/* Core Billing Ledger & Payment Button */}
        <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-xs space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-bold text-zinc-900 text-base">Student Fee Collections</h3>
              <p className="text-xs text-zinc-400">Payment receipt ledgers and accounts bills tracking</p>
            </div>
            <button
              id="finance-record-pay-btn"
              onClick={() => setShowRecordPayment(true)}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3 py-2 rounded-lg text-xs"
            >
              <Plus size={14} className="inline mr-1" /> Record Fee Payment
            </button>
          </div>

          <div className="border border-zinc-200 rounded-xl overflow-hidden">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-zinc-50 border-b border-zinc-200 text-zinc-400 text-[9px] uppercase tracking-wider font-mono">
                  <th className="p-4 font-bold">Ledger No</th>
                  <th className="p-4 font-bold">Student Reference</th>
                  <th className="p-4 font-bold">Billing Scope</th>
                  <th className="p-4 font-bold text-right">Paid Inflow</th>
                  <th className="p-4 font-bold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {payments.map(pay => {
                  const sObj = students.find(s => s.id === pay.studentId);
                  return (
                    <tr key={pay.id} className="hover:bg-zinc-50">
                      <td className="p-4 font-mono font-bold text-zinc-400">{pay.receiptNo}</td>
                      <td className="p-4 font-bold text-zinc-700">
                        <div>{sObj?.name}</div>
                        <div className="text-[10px] text-zinc-400 block font-mono mt-0.5">{pay.studentId}</div>
                      </td>
                      <td className="p-4">
                        <span className="font-bold">{pay.purpose}</span>
                        <div className="text-[10px] text-zinc-400 block mt-0.5">{pay.term} • Method: {pay.method.toUpperCase()}</div>
                      </td>
                      <td className="p-4 text-right font-mono font-bold text-emerald-600">
                        {settings.currency}{pay.amountPaid.toLocaleString()}
                      </td>
                      <td className="p-4 text-right">
                        <button
                          id={`finance-receipt-btn-${pay.id}`}
                          onClick={() => setActiveReceipt(pay)}
                          className="px-2.5 py-1 bg-zinc-150 hover:bg-indigo-600 hover:text-white transition rounded text-[10px] font-bold"
                        >
                          Show Slip
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  // 8. Homework Assignment Panel
  const renderHomework = () => {
    return (
      <div className="space-y-6 animate-fade-in" id="panel-homework">
        <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-zinc-200 shadow-xs">
          <div>
            <h3 className="font-bold text-zinc-900 text-base">Course Activities & Homework Tasks</h3>
            <p className="text-xs text-zinc-400">Class activity files and grade responses</p>
          </div>
          {activeRole === 'teacher' && (
            <button
              id="homework-create-btn"
              onClick={() => setShowAddAssignment(true)}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold"
            >
              <Plus size={14} className="inline mr-1" /> Issue Assignment
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {assignments.map(asg => {
            const classObj = classes.find(c => c.id === asg.classId);
            const subjObj = subjects.find(s => s.id === asg.subjectId);
            return (
              <div key={asg.id} className="bg-white rounded-2xl border border-zinc-200 p-5 shadow-xs space-y-4 hover:shadow-md transition">
                <div>
                  <span className="text-[9px] font-bold font-mono tracking-wider bg-zinc-100 px-2 py-0.5 border border-zinc-200 rounded text-zinc-500">
                    {classObj?.name} • {subjObj?.name}
                  </span>
                  <h4 className="font-bold text-zinc-900 text-sm mt-1.5">{asg.title}</h4>
                  <p className="text-xs text-zinc-500 mt-1 leading-snug">{asg.description}</p>
                </div>

                <div className="flex justify-between items-center text-[10px] text-zinc-400 font-mono font-bold bg-zinc-50 px-3 py-2 rounded-lg border border-zinc-150">
                  <span>DUE DATE: {asg.dueDate}</span>
                  <span className="text-emerald-600 font-bold">{asg.submissions.length} RESPONSE(S)</span>
                </div>

                {/* Submissions Section */}
                {activeRole === 'teacher' && asg.submissions.length > 0 && (
                  <div className="pt-3 border-t border-zinc-150 space-y-3">
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Grading Ledger Work:</p>
                    {asg.submissions.map(sub => (
                      <div key={sub.studentId} className="bg-zinc-50 rounded-lg p-3 border border-zinc-200 space-y-2">
                        <div className="flex justify-between text-[11px] font-bold text-zinc-700">
                          <span>{sub.studentName} ({sub.submittedAt})</span>
                          <span className={sub.grade !== undefined ? 'text-emerald-650' : 'text-amber-600'}>
                            {sub.grade !== undefined ? `Score: ${sub.grade}/100` : 'Pending Grade'}
                          </span>
                        </div>
                        <p className="text-xs italic text-zinc-655 font-serif">"{sub.content}"</p>
                        {sub.grade === undefined ? (
                          <div className="flex gap-2 pt-1">
                            <input
                              id={`hw-grade-input-${asg.id}-${sub.studentId}`}
                              type="number"
                              placeholder="Score"
                              className="w-18 bg-white border border-zinc-200 px-2 py-1 rounded text-xs"
                              onChange={e => {
                                (window as any)[`temp_asg_grade_${asg.id}_${sub.studentId}`] = parseInt(e.target.value);
                              }}
                            />
                            <input
                              id={`hw-feedback-input-${asg.id}-${sub.studentId}`}
                              type="text"
                              placeholder="Teacher response feedback..."
                              className="flex-1 bg-white border border-zinc-200 px-2 py-1 rounded text-xs"
                              onChange={e => {
                                (window as any)[`temp_asg_feedback_${asg.id}_${sub.studentId}`] = e.target.value;
                              }}
                            />
                            <button
                              id={`hw-grade-submit-${asg.id}-${sub.studentId}`}
                              onClick={() => {
                                const scoreVal = (window as any)[`temp_asg_grade_${asg.id}_${sub.studentId}`] || 0;
                                const fbVal = (window as any)[`temp_asg_feedback_${asg.id}_${sub.studentId}`] || 'Satisfactory work';
                                gradeSubmission(asg.id, sub.studentId, scoreVal, fbVal);
                              }}
                              className="bg-zinc-900 border border-zinc-800 text-white text-[10px] font-bold px-3 py-1 rounded hover:bg-zinc-800"
                            >
                              Assign
                            </button>
                          </div>
                        ) : (
                          <div className="text-[10px] text-zinc-450 border-t border-zinc-200/50 pt-1">Feedback: "{sub.feedback}"</div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // 9. Timetable Panel
  const renderTimetable = () => {
    return (
      <div className="space-y-6 animate-fade-in" id="panel-timetable">
        <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-xs space-y-4">
          <div>
            <h3 className="font-bold text-zinc-900 text-base">Timetables Calendar Map</h3>
            <p className="text-xs text-zinc-400">Class and tutor schedule alignments by weekdays</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] as const).map(day => {
              const slots = timetable.filter(t => t.day === day);
              return (
                <div key={day} className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 space-y-3">
                  <h4 className="font-bold text-zinc-900 text-xs border-b border-zinc-200 pb-2">{day}</h4>
                  {slots.length === 0 ? (
                    <p className="text-[10px] text-zinc-400 italic">No schedules mapped</p>
                  ) : (
                    slots.map(sl => {
                      const subj = subjects.find(s => s.id === sl.subjectId);
                      const tcher = teachers.find(t => t.id === sl.teacherId);
                      return (
                        <div key={sl.id} className="bg-white border border-zinc-150 rounded-lg p-2.5 shadow-2xs space-y-1">
                          <span className="text-[9px] font-mono font-bold text-zinc-405">{sl.time}</span>
                          <h5 className="text-[11px] font-extrabold text-zinc-850 leading-tight">{subj?.name}</h5>
                          <p className="text-[9px] text-zinc-400 leading-none">Class: {sl.classId.toUpperCase()}</p>
                          <p className="text-[9px] text-indigo-600 leading-none">Tutor: {tcher?.name}</p>
                        </div>
                      );
                    })
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // 10. Library Center Tab
  const renderLibrary = () => {
    return (
      <div className="space-y-6 animate-fade-in" id="panel-library">
        <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-xs space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-bold text-zinc-900 text-base">Library Catalogue Inventory</h3>
              <p className="text-xs text-zinc-400">Lend or track borrowed learning manuals</p>
            </div>
            <span className="text-xs font-bold text-zinc-650 bg-zinc-150 px-2.5 py-1 rounded">Book Center</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {books.map(bk => (
              <div key={bk.id} className="border border-zinc-200 rounded-2xl p-5 space-y-4 shadow-3xs flex flex-col justify-between">
                <div>
                  <span className="text-[9px] font-bold font-mono tracking-widest text-emerald-600 uppercase">ISBN: {bk.isbn}</span>
                  <h4 className="font-bold text-zinc-900 text-sm mt-1">{bk.title}</h4>
                  <p className="text-xs text-zinc-400 italic mt-0.5">Author(s): {bk.author}</p>
                </div>

                <div className="flex items-center justify-between text-[11px] bg-zinc-50 p-2.5 border border-zinc-150 rounded-xl">
                  <span className="font-semibold text-zinc-500">Available copies</span>
                  <span className="font-mono font-bold text-zinc-900">{bk.copiesAvailable} / {bk.totalCopies}</span>
                </div>

                {/* Simulated borrow stack */}
                {bk.borrowers.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="text-[9px] font-bold font-mono text-zinc-405 block uppercase">Active borrower logs</span>
                    {bk.borrowers.map((borrower, ix) => (
                      <div key={ix} className="flex justify-between text-[10px] border-b border-zinc-100 pb-1 font-semibold text-zinc-600">
                        <span>{borrower.studentName}</span>
                        <span className={borrower.returned ? 'text-emerald-505' : 'text-rose-504'}>
                          {borrower.returned ? 'Returned' : `Due: ${borrower.dueDate}`}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // 11. Hostel lodging Room manager View
  const renderHostel = () => {
    return (
      <div className="space-y-6 animate-fade-in" id="panel-hostel">
        <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-xs space-y-4">
          <div>
            <h3 className="font-bold text-zinc-900 text-base">Hostel Lodging Allocations</h3>
            <p className="text-xs text-zinc-400">Manage student boarding rooms and bed distributions</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {hostels.map(host => (
              <div key={host.id} className="border border-zinc-200 rounded-2xl p-5 shadow-3xs space-y-4">
                <div>
                  <span className="text-[9px] font-mono tracking-widest font-bold text-indigo-650 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded uppercase">Block Group: {host.type.toUpperCase()}</span>
                  <h4 className="font-bold text-zinc-900 text-sm mt-2">{host.name}</h4>
                  <p className="text-xs text-zinc-400">Room: {host.roomNo} | Capacity: {host.capacity} Beds</p>
                </div>

                <div className="space-y-2.5">
                  <span className="text-[9px] font-bold font-mono text-zinc-450 block uppercase">Beds Grid allocation</span>
                  <div className="grid grid-cols-2 gap-2">
                    {host.beds.map((b, idx) => (
                      <div key={idx} className="bg-zinc-50 border border-zinc-200 rounded-xl p-3 flex flex-col justify-between hover:bg-zinc-100/50 transition">
                        <div className="flex justify-between text-[11px] font-bold">
                          <span className="text-zinc-400">{b.bedNo}</span>
                          <span className={b.studentId ? 'text-emerald-600' : 'text-zinc-400'}>
                            {b.studentId ? 'Occupied' : 'Vacant'}
                          </span>
                        </div>
                        <p className="text-xs font-bold text-zinc-800 tracking-tight mt-1 truncate">{b.studentName || 'Open list'}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // 12. Dynamic Portal sections for specific logins (Student, Parent)
  const renderPortal = () => {
    if (activeRole === 'student') {
      const activeStudent = students[0]; //Liam S. Vance
      const homeworks = assignments.filter(a => a.classId === activeStudent.classId);
      const studentGrades = results.filter(r => r.studentId === activeStudent.id && r.approved);

      const handleSubmitHomeworkLocal = (asgId: string) => {
        if (!submissionCode.trim()) {
          alert("Add assignment submission text to publish.");
          return;
        }
        submitAssignment(asgId, {
          studentId: activeStudent.id,
          studentName: activeStudent.name,
          content: submissionCode
        });
        setSubmissionCode('');
        alert("Homework response submitted to secure class database.");
      };

      return (
        <div className="space-y-6 animate-fade-in" id="panel-student-portal">
          <div className="bg-emerald-950 text-white rounded-2xl p-6 relative overflow-hidden">
            <h3 className="text-lg font-bold">Welcome back, Liam!</h3>
            <p className="text-xs text-emerald-200 mt-1">Check scheduled subjects, assignments, and term academic grades directly below.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Direct homework assignment submissions */}
            <div className="bg-white rounded-2xl border border-zinc-200 p-6 space-y-4">
              <h4 className="font-bold text-zinc-900 text-sm">Class Activities Due</h4>
              <div className="space-y-3">
                {homeworks.map(hw => {
                  const checkSubmitted = hw.submissions.find(s => s.studentId === activeStudent.id);
                  return (
                    <div key={hw.id} className="border border-zinc-150 rounded-xl p-4 bg-zinc-50 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-xs text-zinc-800">{hw.title}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${checkSubmitted ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                          {checkSubmitted ? 'Submitted' : 'Pending Action'}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-500">{hw.description}</p>
                      {checkSubmitted ? (
                        <div className="text-[11px] text-zinc-600 border-t border-zinc-200/50 pt-2 font-medium">
                          <div>My Answer: <span className="italic">"{checkSubmitted.content}"</span></div>
                          {checkSubmitted.grade !== undefined && (
                            <div className="text-emerald-600 font-bold mt-1">Grade: {checkSubmitted.grade}/100 - Feedback: "{checkSubmitted.feedback}"</div>
                          )}
                        </div>
                      ) : (
                        <div className="space-y-2 pt-2 border-t border-zinc-200/50">
                          <textarea
                            id={`homework-code-textarea-${hw.id}`}
                            rows={2}
                            placeholder="Type submission answers/draft content..."
                            value={submissionCode}
                            onChange={e => setSubmissionCode(e.target.value)}
                            className="w-full bg-white border border-zinc-300 rounded-lg p-2 text-xs text-zinc-805 text-zinc-800 focus:outline-none"
                          />
                          <button
                            id={`homework-submit-btn-${hw.id}`}
                            onClick={() => handleSubmitHomeworkLocal(hw.id)}
                            className="w-full bg-zinc-950 font-bold text-white text-[10px] tracking-wide uppercase py-1.5 rounded-lg"
                          >
                            Submit Draft
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Approved Grades */}
            <div className="bg-white rounded-2xl border border-zinc-205 p-6 space-y-4">
              <h4 className="font-bold text-zinc-900 text-sm">Active Terminal Grades</h4>
              <div className="border border-zinc-200 rounded-xl overflow-hidden text-xs">
                {studentGrades.length === 0 ? (
                  <p className="p-4 text-center text-zinc-400 italic">No approved grades registered yet</p>
                ) : (
                  <table className="w-full text-left">
                    <thead className="bg-zinc-50 text-zinc-400 text-[10px] uppercase font-mono border-b border-zinc-250">
                      <tr>
                        <th className="p-3">Course</th>
                        <th className="p-3 text-center">CA</th>
                        <th className="p-3 text-center">Exam</th>
                        <th className="p-3 text-end">Grade</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200 font-mono">
                      {studentGrades.map(g => {
                        const sObj = subjects.find(s => s.id === g.subjectId);
                        return (
                          <tr key={g.id}>
                            <td className="p-3 font-bold font-sans text-zinc-700">{sObj?.name}</td>
                            <td className="p-3 text-center font-bold">{g.continuousAssessment}</td>
                            <td className="p-3 text-center font-bold">{g.examScore}</td>
                            <td className="p-3 text-end font-bold text-emerald-650">{g.grade}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (activeRole === 'parent') {
      const activeChild = students[0]; // Liam S. Vance child
      const childGrades = results.filter(g => g.studentId === activeChild.id && g.approved);

      const handleSendMessageLocal = () => {
        if (!messageText.trim()) return;
        setParentMessages(prev => [
          ...prev,
          { id: `m-${Date.now()}`, from: 'Self', to: 'Form Teacher', text: messageText, date: new Date().toISOString().split('T')[0] }
        ]);
        setMessageText('');
        alert("Encrypted notice message transmitted securely to parent-teacher database thread.");
      };

      return (
        <div className="space-y-6 animate-fade-in" id="panel-parent-portal">
          <div className="bg-indigo-900 text-zinc-50 p-6 rounded-2xl">
            <h3 className="text-lg font-bold">Guardian Workspace: Sarah Vance</h3>
            <p className="text-xs text-indigo-200 mt-1">Supervising academics for child: <span className="font-extrabold text-white text-sm">{activeChild.name}</span></p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Quick Metrics */}
            <div className="bg-white rounded-2xl border border-zinc-200 p-6 space-y-4">
              <h4 className="font-bold text-zinc-900 text-sm">Child Academics & Attendance Rate</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 text-center">
                  <span className="text-zinc-400 text-[10px] font-bold block uppercase">Attendance Rate</span>
                  <span className="text-2xl font-mono font-bold text-zinc-800">{activeChild.attendanceRate}%</span>
                </div>
                <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 text-center">
                  <span className="text-zinc-400 text-[10px] font-bold block uppercase">GPA Rank</span>
                  <span className="text-2xl font-mono font-bold text-zinc-850">{activeChild.gpa || '0.00'}</span>
                </div>
              </div>

              {/* Fee Outstanding */}
              <div className="border border-zinc-150 p-4 rounded-xl bg-rose-50/50 border-rose-200 flex justify-between items-center text-xs">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 block">Tuition Unsettled Payments</span>
                  <span className="text-sm font-mono font-bold text-rose-955">{settings.currency}{activeChild.balance.toLocaleString()}</span>
                </div>
                <button
                  id="parent-pay-online-btn"
                  onClick={() => {
                    setCurrentTab('fees');
                    setShowRecordPayment(true);
                  }}
                  className="bg-rose-600 text-white font-bold px-3 py-1.5 rounded-lg text-xs"
                >
                  Pay Online
                </button>
              </div>
            </div>

            {/* Direct Message Log to Teachers */}
            <div className="bg-white rounded-2xl border border-zinc-300 p-6 space-y-4">
              <h4 className="font-bold text-zinc-900 text-sm">Class Teacher Inquiry Room</h4>
              <div className="border border-zinc-200 p-3 rounded-xl max-h-40 overflow-y-auto space-y-3 font-medium bg-zinc-50 text-[11px]">
                {parentMessages.map(msg => (
                  <div key={msg.id} className={`flex flex-col ${msg.from === 'Self' ? 'items-end' : 'items-start'}`}>
                    <div className={`p-2 rounded-lg max-w-[85%] ${msg.from === 'Self' ? 'bg-indigo-600 text-white' : 'bg-white text-zinc-800 border border-zinc-200'}`}>
                      {msg.text}
                    </div>
                    <span className="text-[8px] text-zinc-450 mt-1">{msg.date} • {msg.from}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  id="parent-message-text"
                  type="text"
                  value={messageText}
                  onChange={e => setMessageText(e.target.value)}
                  placeholder="Ask class form teacher question..."
                  className="flex-1 bg-zinc-50 border border-zinc-250 font-semibold rounded-lg px-2.5 py-1.5 text-xs text-zinc-800 focus:outline-none"
                  onKeyDown={e => { if (e.key === 'Enter') handleSendMessageLocal(); }}
                />
                <button
                  id="parent-msg-send-btn"
                  onClick={handleSendMessageLocal}
                  className="bg-indigo-600 hover:bg-indigo-500 font-bold text-white text-[11px] px-3 py-1.5 rounded-lg"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-white p-6 rounded-2xl text-center border text-zinc-400 font-medium">Reset Portal simulation widget header to 'Student Portal' or 'Guardian Portal' to active panels.</div>
    );
  };

  // 13. General broadcast Board
  const renderAnnouncements = () => {
    // Local Sub-tab State
    const [subTab, setSubTab] = useState<'feed' | 'notices' | 'studio' | 'gateway' | 'logs'>('feed');

    // Local form states
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState<'announcement' | 'alert' | 'urgent'>('announcement');
    const [content, setContent] = useState('');
    const [selectedTargetRoles, setSelectedTargetRoles] = useState<any[]>(['student', 'parent', 'teacher']);
    const [channels, setChannels] = useState({ inApp: true, email: true, sms: false });
    const [emailTemplate, setEmailTemplate] = useState('Dear {role},\n\nWe would like to notify you that: \n\n{content}\n\nThis notice was sent to the official Academy Portal relative to your account session of {session}.\n\nBest regards,\n{school_name} - Academic Administration Board');
    const [smsTemplate, setSmsTemplate] = useState('Alert from {school_name}: {title} - Read details on your portal.');

    // Simulated Gateway configuration
    const [gatewaySettings, setGatewaySettings] = useState({
      smtpHost: 'smtp.academy-edge.org',
      smtpPort: '587',
      senderEmail: 'bulletins@academy-edge.org',
      twilioSid: 'ACcc11da48b11c43aa1b98aefc5112faee3',
      smsSenderHeader: 'ACADEMY',
      rateLimitSec: '2',
      simulateSuccess: true
    });

    const [isTestingSmtp, setIsTestingSmtp] = useState(false);
    const [isTestingTwilio, setIsTestingTwilio] = useState(false);

    // Toggle specific roles
    const toggleTargetRole = (role: string) => {
      setSelectedTargetRoles(prev =>
        prev.includes(role) ? prev.filter(r => r !== role) : [...prev, role]
      );
    };

    const handleSelectAllRoles = () => {
      setSelectedTargetRoles([
        'super_admin', 'school_owner', 'principal', 'vice_principal', 'teacher',
        'student', 'parent', 'accountant', 'librarian', 'hostel_manager'
      ]);
    };

    const handleClearAllRoles = () => {
      setSelectedTargetRoles([]);
    };

    // Form submission
    const handleDispatchNotification = (e: any) => {
      e.preventDefault();
      if (!title.trim() || !content.trim()) {
        alert('Please specify both bulletin title and body message text.');
        return;
      }
      if (selectedTargetRoles.length === 0) {
        alert('Please assign at least one recipient portal role target.');
        return;
      }

      addNotification({
        title,
        content,
        category,
        targetRoles: selectedTargetRoles,
        channels,
        emailTemplate: channels.email ? emailTemplate : undefined,
        smsTemplate: channels.sms ? smsTemplate : undefined
      });

      // Clear fields
      setTitle('');
      setContent('');
      alert(`Success! Broadcast "${title}" placed in dynamic SMS/Email dispatch threads. Sent to ${selectedTargetRoles.length} target portal configurations in real-time.`);
      setSubTab('logs');
    };

    // Filter relevant notifications for current active role
    const matchingNotifications = notifications.filter(
      n => n.targetRoles === 'all' || (Array.isArray(n.targetRoles) && n.targetRoles.includes(activeRole))
    );

    const isManagementRole = ['super_admin', 'school_owner', 'principal', 'vice_principal'].includes(activeRole);

    return (
      <div className="space-y-6 animate-fade-in font-sans" id="panel-announcements">
        {/* Bento Header */}
        <div className="bg-white rounded-3xl border border-zinc-200 p-6 md:p-8 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <h3 className="font-sans font-bold text-zinc-900 text-lg md:text-xl tracking-tight select-none">Noticeboard & Broadcast Center</h3>
            <p className="text-xs text-zinc-400 font-medium">Enterprise announcement publisher, role-based filters, and SMTP/SMS outbound integrations</p>
          </div>

          {/* Sub Navigation Tabs */}
          <div className="flex flex-wrap gap-1.5 p-1 bg-zinc-100 rounded-2xl border border-zinc-200">
            <button
              onClick={() => setSubTab('feed')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                subTab === 'feed' ? 'bg-white text-zinc-950 shadow-xs' : 'text-zinc-500 hover:text-zinc-800'
              }`}
            >
              📥 In-App Feed
            </button>
            <button
              onClick={() => setSubTab('notices')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                subTab === 'notices' ? 'bg-white text-zinc-950 shadow-xs' : 'text-zinc-500 hover:text-zinc-800'
              }`}
            >
              📢 Public Notices
            </button>
            <button
              onClick={() => setSubTab('studio')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                subTab === 'studio' ? 'bg-white text-zinc-950 shadow-xs' : 'text-zinc-500 hover:text-zinc-800'
              }`}
            >
              🛠 Dispatcher Studio
            </button>
            <button
              onClick={() => setSubTab('gateway')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                subTab === 'gateway' ? 'bg-white text-zinc-950 shadow-xs' : 'text-zinc-500 hover:text-zinc-800'
              }`}
            >
              ⚙️ Integrations
            </button>
            <button
              onClick={() => setSubTab('logs')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                subTab === 'logs' ? 'bg-white text-zinc-950 shadow-xs' : 'text-zinc-500 hover:text-zinc-800'
              }`}
            >
              📊 Delivery Analytics
            </button>
          </div>
        </div>

        {/**************** SUB-VIEW: IN-APP ALERTS FEED ***************/}
        {subTab === 'feed' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Cols: Feed List */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-white rounded-3xl border border-zinc-200 p-6 shadow-xs space-y-4">
                <div className="flex justify-between items-center select-none border-b border-zinc-100 pb-3">
                  <h4 className="font-bold text-sm text-zinc-850 uppercase tracking-wider">Your Simulated Portal Feed</h4>
                  {matchingNotifications.some(n => !readNotificationIds.includes(n.id)) && (
                    <button
                      onClick={() => markAllNotificationsAsRead()}
                      className="text-xs text-indigo-600 hover:text-indigo-700 font-extrabold flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <CheckCheck size={14} /> Clear Unreads
                    </button>
                  )}
                </div>

                <div className="space-y-4">
                  {matchingNotifications.length === 0 ? (
                    <div className="p-12 text-center space-y-2 select-none border border-dashed border-zinc-200 rounded-2xl bg-zinc-50/50">
                      <div className="text-3xl">📭</div>
                      <h5 className="font-bold text-zinc-700 text-xs">Feed is Clean</h5>
                      <p className="text-[11px] text-zinc-400">There are no administrative circulars dispatched to your simulated role ({activeRole.toUpperCase().replace('_', ' ')}) at this hour.</p>
                    </div>
                  ) : (
                    matchingNotifications.map(notif => {
                      const isUnread = !readNotificationIds.includes(notif.id);
                      let borderTheme = 'border-l-indigo-500';
                      let iconEmoji = '📢';
                      let badgeBg = 'bg-indigo-50 text-indigo-750 border-indigo-150';
                      if (notif.category === 'urgent') {
                        borderTheme = 'border-l-rose-500';
                        iconEmoji = '🚨';
                        badgeBg = 'bg-rose-50 text-rose-750 border-rose-150';
                      } else if (notif.category === 'alert') {
                        borderTheme = 'border-l-amber-500';
                        iconEmoji = '⚠️';
                        badgeBg = 'bg-amber-50 text-amber-700 border-amber-150';
                      }

                      return (
                        <div
                          key={notif.id}
                          className={`border border-zinc-200 border-l-4 ${borderTheme} rounded-2xl p-5 hover:shadow-xs transition duration-200 bg-white space-y-3.5 relative ${
                            isUnread ? 'bg-indigo-50/10 border-indigo-100/70 shadow-2xs' : ''
                          }`}
                        >
                          <div className="flex justify-between items-start gap-2 text-[10px]">
                            <div className="flex items-center gap-2">
                              <span className={`px-2 py-0.5 rounded-md font-extrabold text-[9px] uppercase border ${badgeBg}`}>
                                {iconEmoji} {notif.category}
                              </span>
                              <span className="font-mono text-zinc-400 font-bold">{notif.createdAt}</span>
                            </div>
                            <div className="flex items-center gap-1 select-none">
                              {notif.channels.inApp && (
                                <span className="bg-zinc-100 text-zinc-505 p-1 rounded-md border border-zinc-200 flex items-center justify-center text-[10px]" title="In-App Feed Enabled">📲</span>
                              )}
                              {notif.channels.email && (
                                <span className={`p-1 rounded-md border flex items-center justify-center text-[10px] ${notif.emailStatus === 'sent' ? 'bg-emerald-50 text-emerald-600 border-emerald-150' : 'bg-zinc-100 text-zinc-400 border-zinc-200'}`} title="Email Dispatch Enabled">✉️</span>
                              )}
                              {notif.channels.sms && (
                                <span className={`p-1 rounded-md border flex items-center justify-center text-[10px] ${notif.smsStatus === 'sent' ? 'bg-emerald-50 text-emerald-600 border-emerald-150' : 'bg-zinc-100 text-zinc-400 border-zinc-200'}`} title="SMS Broadcast Enabled">💬</span>
                              )}
                            </div>
                          </div>

                          <div className="space-y-1">
                            <h5 className={`font-bold text-sm text-zinc-900 font-sans tracking-tight ${isUnread ? 'text-zinc-950 font-extrabold' : 'text-zinc-800'}`}>
                              {notif.title}
                            </h5>
                            <p className="text-xs text-zinc-500 leading-relaxed font-semibold whitespace-pre-wrap font-sans">
                              {notif.content}
                            </p>
                          </div>

                          <div className="border-t border-zinc-100/70 pt-2.5 flex items-center justify-between text-[10px] select-none text-zinc-400 font-bold">
                            <span>Author: {notif.senderName} • <span className="uppercase text-[9px] px-1 rounded bg-zinc-100 text-zinc-500">{notif.senderRole}</span></span>
                            {isUnread ? (
                              <button
                                onClick={() => markNotificationAsRead(notif.id)}
                                className="bg-indigo-600 hover:bg-indigo-500 hover:text-emerald-50 text-white font-mono uppercase font-extrabold px-3 py-1 rounded-lg transition-colors cursor-pointer"
                              >
                                Mark as Read
                              </button>
                            ) : (
                              <span className="text-emerald-600 font-bold flex items-center gap-0.5 font-mono">
                                ✓ Seen
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>

            {/* Right column: Portal Intelligence and Quick Controls */}
            <div className="space-y-6">
              {/* Bento widget 1: simulated status */}
              <div className="bg-white rounded-3xl border border-zinc-200 p-6 shadow-xs space-y-4">
                <h4 className="font-bold text-zinc-900 text-sm select-none border-b border-zinc-100 pb-2 flex items-center gap-1.5">
                  <ShieldAlert size={16} className="text-indigo-600" /> Simulated Persona Desk
                </h4>
                <div className="space-y-3.5 text-xs text-zinc-650 font-semibold font-sans">
                  <div className="p-3 bg-zinc-50 rounded-2xl border border-zinc-150 flex items-center gap-2">
                    <div id="btn-feed-user-badge" className="w-9 h-9 rounded-full bg-indigo-900 border border-indigo-800 flex items-center justify-center text-[10px] text-zinc-50 font-bold uppercase shrink-0 font-mono">
                      {activeRole.slice(0, 2)}
                    </div>
                    <div>
                      <p className="text-[10px] text-zinc-400 font-bold uppercase font-mono">Simulated Role Channel</p>
                      <h5 className="font-bold text-zinc-900 uppercase font-sans tracking-tight text-xs">{activeRole.toUpperCase().replace('_', ' ')}</h5>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="bg-zinc-50/50 border border-zinc-200 p-3 rounded-2xl text-center space-y-1">
                      <p className="text-[9px] text-zinc-400 font-mono uppercase font-bold">Unread Alerts</p>
                      <p className="text-base font-bold text-rose-600">{matchingNotifications.filter(n => !readNotificationIds.includes(n.id)).length}</p>
                    </div>
                    <div className="bg-zinc-50/50 border border-zinc-200 p-3 rounded-2xl text-center space-y-1">
                      <p className="text-[9px] text-zinc-400 font-mono uppercase font-bold">Scoped Boards</p>
                      <p className="text-base font-bold text-indigo-600">{matchingNotifications.length}</p>
                    </div>
                  </div>

                  <div className="bg-indigo-50/30 border border-indigo-100 rounded-3xl p-4 text-[11px] text-indigo-950 font-sans leading-relaxed">
                    <strong>Role Filtering Active:</strong> This sandbox leverages context-evaluated rule sets matching the visual portal toggle in your top bar. Changing simulated portals will instantly redraw notification feeds relative to scope.
                  </div>
                </div>
              </div>

              {/* Bento widget 2: emergency support connections */}
              <div className="bg-white rounded-3xl border border-zinc-200 p-6 shadow-xs space-y-4">
                <h4 className="font-bold text-zinc-900 text-sm select-none border-b border-zinc-100 pb-2">🔔 Circular Alert Protocol</h4>
                <p className="text-[11px] text-zinc-400 leading-relaxed font-semibold">Under security protocol guidelines, certain communications classified as <strong>"Urgent"</strong> or <strong>"Alert"</strong> trigger bypass priority routines delivering direct mobile integrations.</p>
                <div className="space-y-2 font-semibold text-[11px] text-zinc-650">
                  <div className="flex items-center justify-between p-2 bg-rose-50/50 rounded-xl text-rose-955 border border-rose-100">
                    <span>🚨 Urgent Bulletins</span>
                    <span>Push + InApp Feed</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-amber-50/50 rounded-xl text-amber-955 border border-amber-100">
                    <span>⚠️ Warning Banners</span>
                    <span>Email + InApp Feed</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-slate-50 rounded-xl text-slate-800 border border-slate-100">
                    <span>📢 Standard Bulletins</span>
                    <span>InApp Feed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/**************** SUB-VIEW: PUBLIC BROADCAST NEWS ***************/}
        {subTab === 'notices' && (
          <div className="bg-white rounded-3xl border border-zinc-200 p-6 md:p-8 shadow-xs space-y-6">
            <div className="flex justify-between items-center border-b border-zinc-100 pb-4">
              <div>
                <h3 className="font-bold text-zinc-900 text-sm md:text-base tracking-tight">Public Academy Noticeboard</h3>
                <p className="text-xs text-zinc-400">Broad notices visible to student boards, parent monitors, and public visitors</p>
              </div>
              {isManagementRole && (
                <button
                  id="notices-add-legacy"
                  onClick={() => setShowAddAnnouncement(true)}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer flex items-center gap-1 transition-colors"
                >
                  <Plus size={14} /> Publish Notice
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {announcements.map(ann => (
                <div key={ann.id} className="border border-zinc-200 rounded-2xl p-5 hover:bg-zinc-50/50 hover:shadow-xs transition duration-200 space-y-3 shadow-2xs bg-white text-zinc-500">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="font-mono text-zinc-400 font-bold">{ann.date}</span>
                    <span className="bg-zinc-105 text-zinc-650 px-2.5 py-0.5 rounded font-extrabold uppercase border border-zinc-150">Target: {ann.targetAudience}</span>
                  </div>
                  <h4 className="font-bold text-zinc-900 text-sm tracking-tight">{ann.title}</h4>
                  <p className="text-xs text-zinc-500 leading-relaxed font-semibold">{ann.content}</p>
                  <div className="border-t border-zinc-150 pt-2 text-[10px] text-zinc-400 font-bold flex items-center justify-between">
                    <span>Sender: {ann.senderName}</span>
                    <span className="text-emerald-600 font-bold font-mono">📡 School-wide notice</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/**************** SUB-VIEW: DISPATCHER STUDIO ***************/}
        {subTab === 'studio' && (
          <div className="bg-white rounded-3xl border border-zinc-200 p-6 md:p-8 shadow-xs space-y-6">
            {!isManagementRole ? (
              <div className="p-12 text-center space-y-4 max-w-lg mx-auto select-none">
                <div className="text-4xl text-rose-600">🛡️</div>
                <h4 className="font-sans font-bold text-base text-zinc-900">Dispatcher Portal Locked</h4>
                <p className="text-xs text-zinc-400 leading-relaxed font-semibold">To simulation safeguard administrative threads, creating or issuing targeted notices requires administrative authority (Super Admin, Principal, or School Owner). Currently simulating: <span className="uppercase text-rose-600 font-bold">{activeRole}</span></p>
                <div className="p-3 bg-zinc-50 border border-zinc-150 rounded-2xl text-[11px] text-zinc-500">
                  Switch the <strong>Simulated Portal</strong> in the top header navbar to quickly unlock this form.
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-zinc-900 text-base tracking-tight">Notification Dispatcher Engine</h3>
                  <p className="text-xs text-zinc-400">Publish high-priority circular alerts with multi-role matrix maps and dynamic email/SMS template triggers.</p>
                </div>

                <form onSubmit={handleDispatchNotification} id="dispatcher-studio-form" className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-xs text-zinc-650 font-semibold font-sans">
                  {/* Left columns (2/3 width) - Content variables */}
                  <div className="lg:col-span-2 space-y-5 bg-zinc-50/50 border border-zinc-200 p-6 rounded-3xl">
                    <div>
                      <label className="block text-zinc-500 mb-1.5 font-bold uppercase">Broadcast Title Header</label>
                      <input
                        id="dispatcher-title"
                        type="text"
                        required
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        placeholder="e.g. End of Term Results Verification and Account Settlement"
                        className="w-full bg-white border border-zinc-250 py-2.5 px-3 rounded-lg text-zinc-800 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-zinc-500 mb-1.5 font-bold uppercase">Notification Severity Category</label>
                        <select
                          id="dispatcher-category"
                          value={category}
                          onChange={e => setCategory(e.target.value as any)}
                          className="w-full bg-white border border-zinc-250 py-2.5 px-3 rounded-lg text-zinc-800 cursor-pointer select-none"
                        >
                          <option value="announcement">📢 Standard Announcement</option>
                          <option value="alert">⚠️ Action Alert Notice</option>
                          <option value="urgent">🚨 High-Priority Urgent Bulletin</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-zinc-500 mb-1.5 font-bold uppercase font-sans">Author signature stamp</label>
                        <input
                          type="text"
                          disabled
                          value={`${activeRole.toUpperCase().replace('_', ' ')} (Simulated Active Role)`}
                          className="w-full bg-zinc-100 border border-zinc-200 py-2.5 px-3 rounded-lg text-zinc-400 cursor-not-allowed"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-zinc-500 mb-1.5 font-bold uppercase">Detailed Circular Message Body</label>
                      <textarea
                        id="dispatcher-content"
                        rows={4}
                        required
                        value={content}
                        onChange={e => setContent(e.target.value)}
                        placeholder="Provide the core bulletin announcements here. Template tags {role}, {school_name} can be used inside specialized channels."
                        className="w-full bg-white border border-zinc-250 p-3 rounded-lg text-zinc-800 focus:ring-1 focus:ring-indigo-500 focus:outline-none font-sans leading-relaxed"
                      />
                    </div>

                    {/* Role Target matrix mapper */}
                    <div className="space-y-2 border-t border-zinc-200/50 pt-4">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 select-none">
                        <label className="block text-zinc-500 font-bold uppercase">Recipient Role Targets Matrix</label>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={handleSelectAllRoles}
                            className="bg-zinc-200 hover:bg-zinc-350 text-zinc-700 px-2.5 py-1 rounded text-[10px] uppercase font-mono tracking-wider transition-colors cursor-pointer"
                          >
                            Select All
                          </button>
                          <button
                            type="button"
                            onClick={handleClearAllRoles}
                            className="bg-zinc-100 hover:bg-zinc-200 text-zinc-505 px-2.5 py-1 rounded text-[10px] uppercase font-mono tracking-wider transition-colors cursor-pointer border border-zinc-200"
                          >
                            Clear Selection
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 pt-1">
                        {[
                          { role: 'super_admin', label: 'Super Admin' },
                          { role: 'school_owner', label: 'School Owner' },
                          { role: 'principal', label: 'Principal' },
                          { role: 'vice_principal', label: 'Vice Principal' },
                          { role: 'teacher', label: 'Faculty Teacher' },
                          { role: 'student', label: 'Student Portal' },
                          { role: 'parent', label: 'Parent Guard' },
                          { role: 'accountant', label: 'Acc Bursary' },
                          { role: 'librarian', label: 'Librarian' },
                          { role: 'hostel_manager', label: 'Hostel Mgr' }
                        ].map(item => {
                          const active = selectedTargetRoles.includes(item.role);
                          return (
                            <button
                              type="button"
                              key={item.role}
                              onClick={() => toggleTargetRole(item.role)}
                              className={`p-2 rounded-xl text-center border font-sans font-bold text-[10px] uppercase transition-all truncate cursor-pointer ${
                                active
                                  ? 'bg-indigo-600 text-white border-indigo-500 shadow-3xs hover:bg-indigo-700'
                                  : 'bg-white text-zinc-500 border-zinc-200 hover:border-zinc-350'
                              }`}
                            >
                              {active ? '✓ ' : ''}{item.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Right Column (1/3 width) - Outbound Delivery configurations */}
                  <div className="space-y-5 bg-zinc-55 bg-zinc-50/50 border border-zinc-200 p-6 rounded-3xl">
                    <label className="block text-zinc-500 font-bold uppercase select-none border-b border-zinc-200 pb-2">Outbound Dispatch Channels</label>

                    {/* Channel 1: InApp */}
                    <div className="p-3 bg-white border border-zinc-200 rounded-2xl flex items-start gap-2.5">
                      <input
                        type="checkbox"
                        checked
                        disabled
                        className="mt-1 w-4 h-4 text-indigo-600 border-zinc-300 rounded focus:ring-indigo-500 cursor-not-allowed"
                      />
                      <div className="space-y-0.5">
                        <span className="font-bold text-zinc-800">InApp Alerts Center</span>
                        <p className="text-[10px] text-zinc-400 font-semibold leading-snug">Renders standard live alert counts and badges on target dashboards.</p>
                      </div>
                    </div>

                    {/* Channel 2: Email */}
                    <div className="p-3 bg-white border border-zinc-200 rounded-2xl space-y-3.5">
                      <div className="flex items-start gap-2.5 select-none font-sans">
                        <input
                          id="checkbox-sms-selector"
                          type="checkbox"
                          checked={channels.email}
                          onChange={e => setChannels(prev => ({ ...prev, email: e.target.checked }))}
                          className="mt-1 w-4 h-4 text-indigo-600 border-zinc-300 rounded focus:ring-indigo-500 cursor-pointer shadow-none"
                        />
                        <div className="space-y-0.5 pointer-events-none">
                          <span className="font-bold text-zinc-855 text-zinc-800">Incorporate SMTP Mail</span>
                          <p className="text-[10px] text-zinc-400 font-semibold leading-snug font-sans">Prepares off-site templates and triggers targeted server smtp threads.</p>
                        </div>
                      </div>

                      {channels.email && (
                        <div className="space-y-1.5 animate-slide-down">
                          <label className="block text-[9px] text-zinc-450 uppercase font-bold font-mono">Mail Template Body (HTML Supported)</label>
                          <textarea
                            rows={4}
                            value={emailTemplate}
                            onChange={e => setEmailTemplate(e.target.value)}
                            className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-[10px] font-mono text-zinc-700 leading-normal focus:outline-none"
                          />
                        </div>
                      )}
                    </div>

                    {/* Channel 3: SMS */}
                    <div className="p-3 bg-white border border-zinc-200 rounded-2xl space-y-3.5">
                      <div className="flex items-start gap-2.5 select-none">
                        <input
                          id="checkbox-sms-selector-sms"
                          type="checkbox"
                          checked={channels.sms}
                          onChange={e => setChannels(prev => ({ ...prev, sms: e.target.checked }))}
                          className="mt-1 w-4 h-4 text-indigo-600 border-zinc-300 rounded focus:ring-indigo-500 cursor-pointer"
                        />
                        <div className="space-y-0.5 pointer-events-none">
                          <span className="font-bold text-zinc-855 text-zinc-800">Incorporate Twilio SMS API</span>
                          <p className="text-[10px] text-zinc-400 font-semibold leading-snug">Dispatches real GSM texting strings to user account registries.</p>
                        </div>
                      </div>

                      {channels.sms && (
                        <div className="space-y-1.5 animate-slide-down">
                          <div className="flex justify-between items-center text-[9px] text-zinc-450 font-bold font-mono">
                            <label className="uppercase">Texting payload template</label>
                            <span className="text-indigo-600">{smsTemplate.length}/160 chars</span>
                          </div>
                          <textarea
                            rows={3}
                            value={smsTemplate}
                            maxLength={160}
                            onChange={e => setSmsTemplate(e.target.value)}
                            className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-[10px] font-mono text-zinc-700 leading-relaxed focus:outline-none"
                          />
                        </div>
                      )}
                    </div>

                    <button
                      id="studio-submit-dispatch"
                      type="submit"
                      className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 text-center font-bold text-xs uppercase tracking-wider rounded-2xl cursor-pointer shadow-xs font-sans border-none"
                    >
                      🚀 Deploy Targeted Broadcast Engine
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}

        {/**************** SUB-VIEW: SMTP / SMS SETTINGS GATEWAY ***************/}
        {subTab === 'gateway' && (
          <div className="bg-white rounded-3xl border border-zinc-200 p-6 md:p-8 shadow-xs space-y-6">
            <div className="flex justify-between items-center border-b border-zinc-100 pb-4 select-none">
              <div>
                <h3 className="font-sans font-bold text-zinc-900 text-sm md:text-base tracking-tight">Outbox Communications Gateway</h3>
                <p className="text-xs text-zinc-400">Manage Twilio GSM Credentials, SMTP variables, and delivery throttling queues</p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold uppercase rounded-full bg-emerald-50 border border-emerald-250 text-emerald-800">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" /> Connection Stable
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-xs text-zinc-650 font-semibold font-sans">
              {/* SMTP configuration */}
              <div className="bg-zinc-50/50 border border-zinc-200 p-5 rounded-3xl space-y-4">
                <h4 className="font-sans font-bold text-zinc-900 text-xs flex items-center gap-1.5 uppercase border-b border-zinc-200/70 pb-2">
                  <Mail size={16} className="text-blue-600 animate-pulse" /> SMTP Mail Relay settings
                </h4>

                <div className="space-y-3">
                  <div>
                    <label className="block text-zinc-500 mb-1 font-bold">Mail Server Relay Host</label>
                    <input
                      type="text"
                      value={gatewaySettings.smtpHost}
                      onChange={e => setGatewaySettings(prev => ({ ...prev, smtpHost: e.target.value }))}
                      className="w-full bg-white border border-zinc-250 py-2 px-2.5 rounded-lg text-zinc-800 focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-zinc-500 mb-1 font-bold">Relay Port</label>
                      <input
                        type="text"
                        value={gatewaySettings.smtpPort}
                        onChange={e => setGatewaySettings(prev => ({ ...prev, smtpPort: e.target.value }))}
                        className="w-full bg-white border border-zinc-250 py-2 px-2.5 rounded-lg text-zinc-850 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-zinc-500 mb-1 font-bold">Relay Security</label>
                      <select className="w-full bg-white border border-zinc-250 py-2 px-2 border-zinc-200 rounded-lg text-zinc-805 cursor-pointer">
                        <option>SSL/TLS (Explicit)</option>
                        <option>STARTTLS (Implicit)</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-zinc-500 mb-1 font-bold">Sender Envelope Account</label>
                    <input
                      type="email"
                      value={gatewaySettings.senderEmail}
                      onChange={e => setGatewaySettings(prev => ({ ...prev, senderEmail: e.target.value }))}
                      className="w-full bg-white border border-zinc-250 py-2 px-2.5 rounded-lg text-zinc-800 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setIsTestingSmtp(true);
                    setTimeout(() => {
                      setIsTestingSmtp(false);
                      alert(`SMTP Handshake to ${gatewaySettings.smtpHost}:${gatewaySettings.smtpPort} validated successfully. MX logs cleared.`);
                    }, 1200);
                  }}
                  className="w-full bg-indigo-50 border border-indigo-200 hover:bg-indigo-100 text-indigo-700 font-bold py-2.5 px-4 rounded-xl text-xs transition cursor-pointer flex items-center justify-center gap-1 border-none"
                >
                  {isTestingSmtp ? 'Verifying Handshake...' : '✓ Test SMTP Connection'}
                </button>
              </div>

              {/* Twilio SMS settings */}
              <div className="bg-zinc-50/50 border border-zinc-200 p-5 rounded-3xl space-y-4">
                <h4 className="font-sans font-bold text-zinc-900 text-xs flex items-center gap-1.5 uppercase border-b border-zinc-200/70 pb-2">
                  <Smartphone size={16} className="text-red-650" /> TWILIO SMS Gateway API
                </h4>

                <div className="space-y-3">
                  <div>
                    <label className="block text-zinc-500 mb-1 font-bold">Twilio ACCOUNT SID (Live)</label>
                    <input
                      type="text"
                      readOnly
                      value={gatewaySettings.twilioSid}
                      className="w-full bg-zinc-150 border border-zinc-200 py-2 px-1 rounded-lg text-zinc-500 select-none font-mono cursor-not-allowed text-[11px]"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-500 mb-1 font-bold font-sans">Sender Sender-ID Header (GSM)</label>
                    <input
                      type="text"
                      maxLength={11}
                      value={gatewaySettings.smsSenderHeader}
                      onChange={e => setGatewaySettings(prev => ({ ...prev, smsSenderHeader: e.target.value }))}
                      className="w-full bg-white border border-zinc-250 py-2 px-2.5 rounded-lg text-zinc-800 font-mono focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-500 mb-1 font-bold">API Outbound Rate Throttling</label>
                    <select
                      value={gatewaySettings.rateLimitSec}
                      onChange={e => setGatewaySettings(prev => ({ ...prev, rateLimitSec: e.target.value }))}
                      className="w-full bg-white border border-zinc-250 py-2 px-2 rounded-lg text-zinc-808 cursor-pointer"
                    >
                      <option value="1">1 transaction per second (Standard)</option>
                      <option value="2">2 transactions per second (Safe)</option>
                      <option value="5">5 transactions per second (Bulk Stream)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setIsTestingTwilio(true);
                    setTimeout(() => {
                      setIsTestingTwilio(false);
                      alert(`Twilio REST API (Account: ACcc11...ee3) status verified. Signal return - 200 OK. Standard SMS routes are active.`);
                    }, 1200);
                  }}
                  className="w-full bg-indigo-50 border border-indigo-200 hover:bg-indigo-100 text-indigo-700 font-bold py-2.5 px-4 rounded-xl text-xs transition cursor-pointer flex items-center justify-center gap-1 border-none"
                >
                  {isTestingTwilio ? 'Authenticating Access Sid...' : '✓ Test Twilio API'}
                </button>
              </div>

              {/* Developer Configuration variables & templates explanation */}
              <div className="bg-zinc-50/50 border border-zinc-200 p-5 rounded-3xl space-y-4">
                <h4 className="font-sans font-bold text-zinc-900 text-xs flex items-center gap-1.5 uppercase border-b border-zinc-200/70 pb-2">
                  <Terminal size={16} className="text-zinc-650 animate-pulse" /> Environment Configurations
                </h4>

                <div className="text-[11px] leading-relaxed font-sans text-zinc-500 space-y-2.5">
                  <p>In offline mode (Preview Client Sandbox), outbound SMS/Email alerts are simulated with real-time payload templates and delivery logs. For live deployment, define these keys in your <code>.env.example</code> panel:</p>
                  <pre className="p-2.5 bg-zinc-950 text-emerald-400 font-mono text-[9px] rounded-lg tracking-normal overflow-x-auto text-left select-all leading-normal">
{`# SMTP RELAY CONFIG
SMTP_HOST="${gatewaySettings.smtpHost}"
SMTP_PORT=${gatewaySettings.smtpPort}
SMTP_USER="${gatewaySettings.senderEmail}"
SMTP_PASSWORD="YOUR_STORED_RELAY_KEY"

# TWILIO API PARAMS
TWILIO_ACCOUNT_SID="${gatewaySettings.twilioSid}"
TWILIO_AUTH_TOKEN="YOUR_TWILIO_SECRET"
TWILIO_SENDER_HEADER="${gatewaySettings.smsSenderHeader}"`}
                  </pre>
                  <p>Check the outbound delivery queues tab above to inspect the simulated execution logs in real-time.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/**************** SUB-VIEW: DELIVERY ANALYTICS & LOGS ***************/}
        {subTab === 'logs' && (
          <div className="bg-white rounded-3xl border border-zinc-200 p-6 md:p-8 shadow-xs space-y-6">
            <div className="space-y-1 select-none">
              <h3 className="font-sans font-bold text-zinc-900 text-base tracking-tight">Circular Queue & Analytics</h3>
              <p className="text-xs text-zinc-400">Track sent bulletins, read rates, transactional SMS gateway logs, and SMTP statuses</p>
            </div>

            {/* Quick dashboard cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs font-sans font-bold text-zinc-600">
              <div className="bg-zinc-50/75 border border-zinc-250 p-4 rounded-xl flex items-center gap-3.5 shadow-2xs">
                <div className="w-10 h-10 bg-indigo-50 text-indigo-700 border border-indigo-150 rounded-lg flex items-center justify-center text-lg shrink-0 select-none">📢</div>
                <div className="space-y-0.5">
                  <p className="text-[10px] text-zinc-400 uppercase font-mono">Dispatched Bulletins</p>
                  <h5 className="font-bold font-sans text-zinc-950 text-base">{notifications.length}</h5>
                </div>
              </div>

              <div className="bg-zinc-50/75 border border-zinc-250 p-4 rounded-xl flex items-center gap-3.5 shadow-2xs">
                <div className="w-10 h-10 bg-emerald-50 text-emerald-700 border border-emerald-150 rounded-lg flex items-center justify-center text-lg shrink-0 select-none">✓</div>
                <div className="space-y-0.5">
                  <p className="text-[10px] text-zinc-400 uppercase font-mono font-mono">In-App Seen Ratio</p>
                  <h5 className="font-sans text-zinc-950 text-base">
                    {notifications.length > 0
                      ? `${Math.round(((readNotificationIds.length) / (notifications.length * 2.5 > 0 ? notifications.length * 2.5 : 1)) * 100)}%`
                      : 'N/A'
                    }
                  </h5>
                </div>
              </div>

              <div className="bg-zinc-50/75 border border-zinc-250 p-4 rounded-xl flex items-center gap-3.5 shadow-2xs">
                <div className="w-10 h-10 bg-blue-50 text-blue-700 border border-blue-150 rounded-lg flex items-center justify-center text-lg shrink-0 select-none">✉️</div>
                <div className="space-y-0.5">
                  <p className="text-[10px] text-zinc-400 uppercase font-mono">Mail Delivery Queue</p>
                  <h5 className="font-bold font-sans text-zinc-900 text-base">
                    {notifications.filter(n => n.channels.email === true).length} Demands / SENT
                  </h5>
                </div>
              </div>

              <div className="bg-zinc-50/75 border border-zinc-250 p-4 rounded-xl flex items-center gap-3.5 shadow-2xs">
                <div className="w-10 h-10 bg-rose-50 text-rose-700 border border-rose-150 rounded-lg flex items-center justify-center text-lg shrink-0 select-none">💬</div>
                <div className="space-y-0.5">
                  <p className="text-[10px] text-zinc-400 uppercase font-mono">SMS API Push</p>
                  <h5 className="font-bold font-sans text-zinc-900 text-base">
                    {notifications.filter(n => n.channels.sms === true).length} Pushes / ACTIVE
                  </h5>
                </div>
              </div>
            </div>

            {/* Main table log history */}
            <div className="border border-zinc-250 rounded-2xl overflow-hidden shadow-2xs bg-white text-xs font-semibold text-zinc-650 font-sans">
              <div className="overflow-x-auto">
                <table id="delivery-analytics-table" className="w-full text-left border-collapse">
                  <thead className="bg-zinc-50 text-zinc-500 font-mono uppercase text-[10px] select-none border-b border-zinc-200/80">
                    <tr>
                      <th className="py-3 px-4">Broadcast ID</th>
                      <th className="py-3 px-4">Bulletin Subject Title</th>
                      <th className="py-3 px-4">Recipient Portals Map</th>
                      <th className="py-3 px-4">Channels Used</th>
                      <th className="py-3 px-4">SMTP Email</th>
                      <th className="py-3 px-4">Twilio SMS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-150">
                    {notifications.map(notif => (
                      <tr key={notif.id} className="hover:bg-zinc-55 hover:bg-zinc-50/50">
                        <td className="py-3 px-4 font-mono text-[10px] text-zinc-400 truncate max-w-[100px]">{notif.id}</td>
                        <td className="py-3 px-4 font-sans text-zinc-500 font-semibold">
                          <div className="space-y-0.5">
                            <h6 className="font-bold text-zinc-900 truncate max-w-[200px]">{notif.title}</h6>
                            <p className="text-[9px] text-zinc-400 font-mono tracking-tight font-medium">Dispatched by: {notif.senderName} ({notif.createdAt})</p>
                          </div>
                        </td>
                        <td className="py-3 px-4 truncate max-w-[160px] font-sans font-semibold">
                          <span className="font-mono text-[10px] font-bold text-zinc-650 bg-zinc-100 p-1 rounded border border-zinc-200 uppercase">
                            {Array.isArray(notif.targetRoles) ? notif.targetRoles.join(', ') : 'all'}
                          </span>
                        </td>
                        <td className="py-3 px-4 select-none font-sans font-semibold">
                          <div className="flex items-center gap-1">
                            {notif.channels.inApp && <span className="bg-zinc-100 border border-zinc-200 px-1.5 py-0.5 rounded text-[10px] leading-none" title="InApp Notice Active">📲 Feed</span>}
                            {notif.channels.email && <span className="bg-zinc-100 border border-zinc-200 px-1.5 py-0.5 rounded text-[10px] leading-none" title="Email Notice Active">✉️ Email</span>}
                            {notif.channels.sms && <span className="bg-zinc-100 border border-zinc-200 px-1.5 py-0.5 rounded text-[10px] leading-none" title="SMS Notice Active">💬 SMS</span>}
                          </div>
                        </td>
                        <td className="py-3 px-4 select-none font-sans font-semibold">
                          {notif.channels.email ? (
                            <span className="inline-flex items-center gap-1 text-[10px] text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-150">
                              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> {notif.emailStatus?.toUpperCase() || 'SENT'}
                            </span>
                          ) : (
                            <span className="text-zinc-350">-</span>
                          )}
                        </td>
                        <td className="py-3 px-4 select-none font-sans font-semibold border-none">
                          {notif.channels.sms ? (
                            <span className="inline-flex items-center gap-1 text-[10px] text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-150 animate-pulse">
                              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" /> {notif.smsStatus?.toUpperCase() || 'SENT'}
                            </span>
                          ) : (
                            <span className="text-zinc-350">-</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Simulated Live Gateway Activity log pane */}
            <div className="bg-zinc-950 text-zinc-200 p-5 rounded-3xl space-y-3.5 shadow-xs border border-zinc-900 select-none font-mono">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <span className="text-[10px] font-bold text-zinc-450 flex items-center gap-1.5 uppercase font-mono">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" /> Real-time Gateway Output Trace
                </span>
                <span className="text-[9px] text-zinc-500 font-mono lowercase">Relay active</span>
              </div>
              <div className="max-h-40 overflow-y-auto space-y-1.5 font-mono text-[10px] tracking-normal leading-relaxed text-zinc-300">
                <p className="text-zinc-500">[{new Date().toISOString().split('T')[0]} 08:30:15] Outbound broker thread initialized successfully on port 3000...</p>
                <p className="text-emerald-500">[{new Date().toISOString().split('T')[0]} 09:12:05] twilio Rest API responded successfully to SID request (202 ACCEPTED).</p>
                <p className="text-emerald-400 flex items-center gap-1">
                  <span>[{new Date().toISOString().split('T')[0]} 09:12:06] SMTP dispatch thread #2: email relay transaction accepted by Gmail MX relays.</span>
                </p>
                {notifications.some(n => n.channels.sms) && (
                  <p className="text-amber-400">[{new Date().toISOString().split('T')[0]} 12:00:22] SMS outbound buffer batch deploy complete. Gateway successfully texturized. 0 faults.</p>
                )}
                <p className="text-zinc-500">[{new Date().toISOString().split('T')[0]} 15:45:01] Listening for custom dispatch hooks on /api/notifications rest trigger...</p>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // 14. settings parameters view
  const renderSettings = () => {
    const [scName, setScName] = useState(settings.schoolName);
    const [scLogo, setScLogo] = useState(settings.logoUrl);
    const [scSession, setScSession] = useState(settings.currentSession);
    const [scTerm, setScTerm] = useState(settings.currentTerm);
    const [scAddress, setScAddress] = useState(settings.address || '');
    const [scDev, setScDev] = useState(settings.developer || '');
    const [scPhone, setScPhone] = useState(settings.developerPhone || '');

    const handleSaveSettings = () => {
      updateSettings({
        schoolName: scName,
        logoUrl: scLogo,
        currentSession: scSession,
        currentTerm: scTerm,
        address: scAddress,
        developer: scDev,
        developerPhone: scPhone
      });
      alert("Settings configured successfully & updated on metadata.json headers");
    };

    return (
      <div className="space-y-6 animate-fade-in" id="panel-settings">
        <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-xs max-w-2xl space-y-6">
          <div>
            <h3 className="font-bold text-zinc-900 text-base">Academy Profile Configurations</h3>
            <p className="text-xs text-zinc-400">Modify branding parameters, academic cycles and term controls</p>
          </div>

          <div className="space-y-4 text-xs font-semibold text-zinc-600 font-sans">
            <div>
              <label className="block text-zinc-500 mb-1.5 font-bold uppercase">Academy Name Header</label>
              <input
                id="settings-school-name"
                type="text"
                value={scName}
                onChange={e => setScName(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-250 py-2.5 px-3 rounded-lg text-zinc-800 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-zinc-500 mb-1.5 font-bold uppercase">Academy Physical Address</label>
              <textarea
                id="settings-school-address"
                rows={2}
                value={scAddress}
                onChange={e => setScAddress(e.target.value)}
                placeholder="Enter physical address..."
                className="w-full bg-zinc-50 border border-zinc-250 py-2.5 px-3 rounded-lg text-zinc-800 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none resize-none leading-relaxed"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-zinc-500 mb-1.5 font-bold uppercase">Developer Name</label>
                <input
                  id="settings-developer-name"
                  type="text"
                  value={scDev}
                  onChange={e => setScDev(e.target.value)}
                  className="w-full bg-zinc-50 border border-zinc-250 py-2.5 px-3 rounded-lg text-zinc-800 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-zinc-500 mb-1.5 font-bold uppercase">Developer Contact Phone</label>
                <input
                  id="settings-developer-phone"
                  type="text"
                  value={scPhone}
                  onChange={e => setScPhone(e.target.value)}
                  className="w-full bg-zinc-50 border border-zinc-250 py-2.5 px-3 rounded-lg text-zinc-800 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-zinc-500 mb-1.5 font-bold uppercase">Favicon Icon Emblem</label>
                <input
                  id="settings-school-logo"
                  type="text"
                  value={scLogo}
                  onChange={e => setScLogo(e.target.value)}
                  className="w-full bg-zinc-50 border border-zinc-250 py-2.5 px-3 rounded-lg text-zinc-850 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-zinc-500 mb-1.5 font-bold uppercase font-sans">Currency Symbol</label>
                <input
                  id="settings-currency"
                  type="text"
                  disabled
                  value={settings.currency}
                  className="w-full bg-zinc-100 border border-zinc-250 py-2.5 px-3 rounded-lg text-zinc-400 text-xs cursor-not-allowed"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-zinc-500 mb-1.5 font-bold uppercase">Academic Year Session</label>
                <select
                  id="settings-academic-session"
                  value={scSession}
                  onChange={e => setScSession(e.target.value)}
                  className="w-full bg-zinc-50 border border-zinc-250 py-2.5 px-3 rounded-lg text-zinc-800 text-xs cursor-pointer select-none"
                >
                  <option value="2025/2026">2025/2026 Session</option>
                  <option value="2026/2027">2026/2027 Session</option>
                </select>
              </div>
              <div>
                <label className="block text-zinc-500 mb-1.5 font-bold uppercase">Evaluation Academic Term</label>
                <select
                  id="settings-academic-term"
                  value={scTerm}
                  onChange={e => setScTerm(e.target.value)}
                  className="w-full bg-zinc-50 border border-zinc-250 py-2.5 px-3 rounded-lg text-zinc-800 text-xs cursor-pointer select-none"
                >
                  <option value="First Term">First Term Period</option>
                  <option value="Second Term">Second Term Period</option>
                  <option value="Third Term">Third Term Period</option>
                </select>
              </div>
            </div>

            <button
              id="settings-save-btn"
              onClick={handleSaveSettings}
              className="w-full bg-emerald-600 hover:bg-emerald-500 font-extrabold text-white text-xs tracking-wide uppercase py-2.5 rounded-xl cursor-pointer"
            >
              Verify & Save Configuration Changes
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Router dispatcher
  const renderActiveTabContent = () => {
    switch (currentTab) {
      case 'dashboard': return renderDashboard();
      case 'students': return renderStudents();
      case 'teachers': return renderTeachers();
      case 'classes': return renderClasses();
      case 'attendance': return renderAttendance();
      case 'grades': return renderExamination();
      case 'fees': return renderFinance();
      case 'homework': return renderHomework();
      case 'timetable': return renderTimetable();
      case 'library': return renderLibrary();
      case 'hostel': return renderHostel();
      case 'portal': return renderPortal();
      case 'announcements': return renderAnnouncements();
      case 'settings': return renderSettings();
      default: return renderDashboard();
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50 font-sans">
      {/* Dynamic Left Sidebar Component */}
      <Sidebar
        activeRole={activeRole}
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        collapsed={sidebarCollapsed}
        settings={settings}
      />

      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Dynamic Top Navbar Component */}
        <Navbar collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} setCurrentTab={setCurrentTab} />

        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          {renderActiveTabContent()}
        </main>
      </div>

      {/**************** MODALS & PRINTABLE DOCUMENT VIEWS ****************/}

      {/* 1. STUDENT REGISTRATION ADMISSIONS DIALOG */}
      {showAddStudent && (
        <div id="modal-add-student" className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl border border-zinc-200 max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-zinc-150 pb-3">
              <h3 className="font-extrabold text-sm text-zinc-950 uppercase tracking-widest">New Student Admissions Registration</h3>
              <button onClick={() => setShowAddStudent(false)} className="text-zinc-400 hover:text-zinc-650 font-bold">✕</button>
            </div>
            <form
              id="form-add-student"
              onSubmit={e => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                registerStudent({
                  name: fd.get('name') as string,
                  classId: fd.get('classId') as string,
                  stream: fd.get('stream') as string,
                  parentName: fd.get('parentName') as string,
                  parentEmail: fd.get('parentEmail') as string,
                  parentPhone: fd.get('parentPhone') as string,
                  medicalInfo: fd.get('medicalInfo') as string || 'None',
                  photoUrl: fd.get('photoUrl') as string || 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80'
                });
                setShowAddStudent(false);
                alert("Student successfully cataloged inside class database.");
              }}
              className="space-y-4 text-xs font-semibold text-zinc-600 font-sans"
            >
              <div>
                <label className="block mb-1 font-bold">Student Full Name</label>
                <input id="input-student-name" name="name" required className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-xs text-zinc-800" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1 font-bold">Class Grade</label>
                  <select id="select-student-class" name="classId" className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-xs text-zinc-800">
                    {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block mb-1 font-bold">Stream Arm</label>
                  <input id="input-student-stream" name="stream" required defaultValue="A" className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-xs text-zinc-800" />
                </div>
              </div>
              <div>
                <label className="block mb-1 font-bold">Guardian Name</label>
                <input id="input-student-parent-name" name="parentName" required className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-xs text-zinc-800" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1 font-bold">Guardian Email Address</label>
                  <input id="input-student-parent-email" name="parentEmail" type="email" required className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-xs text-zinc-800" />
                </div>
                <div>
                  <label className="block mb-1 font-bold">Guardian Phone Contact</label>
                  <input id="input-student-parent-phone" name="parentPhone" required className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-xs text-zinc-800" />
                </div>
              </div>
              <div>
                <label className="block mb-1 font-bold">Student Photo URL</label>
                <input id="input-student-logo" name="photoUrl" placeholder="https://" className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-xs text-zinc-800" />
              </div>
              <div>
                <label className="block mb-1 font-bold">Health / Medical Records</label>
                <input id="input-student-medical" name="medicalInfo" placeholder="Allergies, minor instructions..." className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-xs text-zinc-800" />
              </div>
              <button
                id="submit-admissions-btn"
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-500 font-extrabold tracking-wide uppercase py-2 text-white rounded cursor-pointer"
              >
                Conclude Enrollment
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 2. TEACHER REGISTRATION FORM */}
      {showAddTeacher && (
        <div id="modal-add-teacher" className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl border border-zinc-200 max-w-xl w-full p-6 space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-extrabold text-sm text-zinc-950 uppercase tracking-widest">Register New Academy Faculty</h3>
              <button onClick={() => setShowAddTeacher(false)} className="text-zinc-400 font-bold">✕</button>
            </div>
            <form
              id="form-add-teacher"
              onSubmit={e => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                registerTeacher({
                  name: fd.get('name') as string,
                  email: fd.get('email') as string,
                  phone: fd.get('phone') as string,
                  subjects: [fd.get('subject') as string],
                  salary: parseFloat(fd.get('salary') as string)
                });
                setShowAddTeacher(false);
                alert("Teacher profile cataloged on secure registry.");
              }}
              className="space-y-4 text-xs font-semibold text-zinc-650"
            >
              <div>
                <label className="block mb-1 font-bold">Teacher Full Name</label>
                <input id="input-teacher-name" name="name" required className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-xs text-zinc-800" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1 font-bold">Work Email Address</label>
                  <input id="input-teacher-email" name="email" type="email" required className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-xs text-zinc-800" />
                </div>
                <div>
                  <label className="block mb-1 font-bold">Phone Number</label>
                  <input id="input-teacher-phone" name="phone" required className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-xs text-zinc-800" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1 font-bold">Course Category</label>
                  <select id="select-teacher-subject" name="subject" className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-xs text-zinc-850 select-none">
                    {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block mb-1 font-bold">Monthly Salary Wage Rate</label>
                  <input id="input-teacher-salary" name="salary" type="number" required defaultValue="3500" className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-xs text-zinc-850" />
                </div>
              </div>
              <button id="submit-teacher-btn" type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 font-extrabold tracking-wide uppercase py-2 text-white rounded">
                Add Educator
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 3. EXAM GRADE ENTRY */}
      {showAddResult && (
        <div id="modal-add-grade" className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl border border-zinc-200 max-w-xl w-full p-6 space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-extrabold text-sm text-zinc-950 uppercase tracking-widest">Continuous Assessments Score Log</h3>
              <button onClick={() => setShowAddResult(false)} className="text-zinc-400 font-bold">✕</button>
            </div>
            <form
              id="form-add-grade"
              onSubmit={e => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                submitScore({
                  studentId: fd.get('studentId') as string,
                  classId: fd.get('classId') as string,
                  subjectId: fd.get('subjectId') as string,
                  term: settings.currentTerm,
                  session: settings.currentSession,
                  continuousAssessment: parseFloat(fd.get('continuousAssessment') as string),
                  examScore: parseFloat(fd.get('examScore') as string)
                });
                setShowAddResult(false);
                alert("Score draft uploaded. Subject grades will compute automatically upon Super Admin verification approval.");
              }}
              className="space-y-4 text-xs font-semibold text-zinc-650"
            >
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1 font-bold">Student Account</label>
                  <select id="select-grade-student" name="studentId" className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-zinc-800">
                    {students.map(s => <option key={s.id} value={s.id}>{s.name} ({s.id})</option>)}
                  </select>
                </div>
                <div>
                  <label className="block mb-1 font-bold">Class Reference</label>
                  <select id="select-grade-class" name="classId" className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-zinc-805">
                    {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block mb-1 font-bold">Subject Course Name</label>
                <select id="select-grade-subject" name="subjectId" className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-zinc-805">
                  {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1 font-bold">Continuous Assessment (Max 40)</label>
                  <input id="input-grade-ca" name="continuousAssessment" type="number" required max={40} className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-zinc-808" />
                </div>
                <div>
                  <label className="block mb-1 font-bold">Terminal Exam Grade (Max 60)</label>
                  <input id="input-grade-exam" name="examScore" type="number" required max={60} className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-zinc-808" />
                </div>
              </div>

              <button id="submit-grade-ledger-btn" type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 font-extrabold tracking-wide uppercase py-2 text-white rounded">
                Record Marks
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 4. PAYMENT RECORDING MODAL */}
      {showRecordPayment && (
        <div id="modal-add-payment" className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl border border-zinc-200 max-w-xl w-full p-6 space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-extrabold text-sm text-zinc-950 uppercase tracking-widest">Tuition Payment Registrar Record</h3>
              <button onClick={() => setShowRecordPayment(false)} className="text-zinc-400 font-bold">✕</button>
            </div>
            <form
              id="form-add-payment"
              onSubmit={e => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                recordPayment({
                  studentId: fd.get('studentId') as string,
                  amountPaid: parseFloat(fd.get('amountPaid') as string),
                  method: fd.get('method') as any,
                  term: settings.currentTerm,
                  purpose: fd.get('purpose') as string
                });
                setShowRecordPayment(false);
                alert("Receipt ledger details created. Student dues balanced updated dynamically.");
              }}
              className="space-y-4 text-xs font-semibold text-zinc-650"
            >
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1 font-bold">Student Billing Reference</label>
                  <select id="select-pay-student" name="studentId" className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-zinc-800">
                    {students.map(s => <option key={s.id} value={s.id}>{s.name} (Due: {settings.currency}{s.balance})</option>)}
                  </select>
                </div>
                <div>
                  <label className="block mb-1 font-bold">Billing Scope Description</label>
                  <input id="input-pay-purpose" name="purpose" defaultValue="Tuition standard fee payment" required className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-zinc-800" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1 font-bold">Payment Method</label>
                  <select id="select-pay-method" name="method" className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-zinc-850 select-none">
                    <option value="bank_transfer">Bank Wire Direct Transfer</option>
                    <option value="card">Credit / Debit Card</option>
                    <option value="cash">Bursary Office Cash Receipts</option>
                  </select>
                </div>
                <div>
                  <label className="block mb-1 font-bold">Amount Paid Inflow</label>
                  <input id="input-pay-amount" name="amountPaid" type="number" required defaultValue="500" className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-zinc-850" />
                </div>
              </div>

              {/* simulated payment sandbox notification */}
              <div className="p-3 bg-zinc-100 border rounded-lg text-[10px] text-zinc-550 border-zinc-200">
                🚀 Sandbox Gateway active. Checking validation standard and token registers automatically.
              </div>

              <button id="submit-bursary-pay-btn" type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 font-extrabold tracking-wide py-2.5 text-white uppercase rounded">
                Publish ledger receipt
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 5. ADD ACADEMIC CLASS */}
      {showAddClass && (
        <div id="modal-add-class" className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl border border-zinc-200 max-w-sm w-full p-6 space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-extrabold text-sm text-zinc-950 uppercase tracking-widest">Map New Class Stream</h3>
              <button onClick={() => setShowAddClass(false)} className="text-zinc-400 font-bold">✕</button>
            </div>
            <form
              id="form-add-class"
              onSubmit={e => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                addClass({
                  name: fd.get('name') as string,
                  streams: (fd.get('streams') as string).split(','),
                  fees: parseFloat(fd.get('fees') as string)
                });
                setShowAddClass(false);
                alert("Academic layout grade cataloged.");
              }}
              className="space-y-4 text-xs font-semibold text-zinc-650"
            >
              <div>
                <label className="block mb-1 font-bold">Grade Arm Identifier</label>
                <input id="input-class-name" name="name" placeholder="Grade 13 Class" required className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-zinc-805" />
              </div>
              <div>
                <label className="block mb-1 font-bold">Arms/Streams comma-separated</label>
                <input id="input-class-streams" name="streams" placeholder="A,B,C" required className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-zinc-805" />
              </div>
              <div>
                <label className="block mb-1 font-bold">Class Annual Standard Fees</label>
                <input id="input-class-fees" name="fees" type="number" required defaultValue="1500" className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-zinc-805" />
              </div>
              <button id="submit-class-btn" type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 font-extrabold tracking-wide uppercase py-2 text-white rounded">
                Map Layout
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 6. ADD SUBJECT COURSE */}
      {showAddSubject && (
        <div id="modal-add-subject" className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl border border-zinc-200 max-w-sm w-full p-6 space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-extrabold text-sm text-zinc-950 uppercase tracking-widest">Register Course Syllabus</h3>
              <button onClick={() => setShowAddSubject(false)} className="text-zinc-400">✕</button>
            </div>
            <form
              id="form-add-subject"
              onSubmit={e => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                addSubject({
                  name: fd.get('name') as string,
                  code: (fd.get('code') as string).toUpperCase()
                });
                setShowAddSubject(false);
                alert("Subject curriculum registered successfully.");
              }}
              className="space-y-4 text-xs font-semibold text-zinc-650"
            >
              <div>
                <label className="block mb-1 font-bold">Subject Display Name</label>
                <input id="input-sub-name" name="name" required className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-zinc-800" />
              </div>
              <div>
                <label className="block mb-1 font-bold">Course Unique Code / ID</label>
                <input id="input-sub-code" name="code" placeholder="MTH101" required className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-zinc-800" />
              </div>
              <button id="submit-subject-btn" type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 font-extrabold tracking-wide uppercase py-2 text-white rounded">
                Add To Directory
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 7. PUBLISH ANNOUNCEMENT MODAL */}
      {showAddAnnouncement && (
        <div id="modal-add-notice" className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl border border-zinc-200 max-w-sm w-full p-6 space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-extrabold text-sm text-zinc-950 uppercase tracking-widest">Publish School Bulletin</h3>
              <button onClick={() => setShowAddAnnouncement(false)} className="text-zinc-400">✕</button>
            </div>
            <form
              id="form-add-notice"
              onSubmit={e => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                addAnnouncement({
                  title: fd.get('title') as string,
                  content: fd.get('content') as string,
                  targetAudience: fd.get('targetAudience') as any
                });
                setShowAddAnnouncement(false);
                alert("Announcement broadcasted successfully.");
              }}
              className="space-y-4 text-xs font-semibold text-zinc-650"
            >
              <div>
                <label className="block mb-1 font-bold">Bulletin Subject Title</label>
                <input id="input-notice-title" name="title" required className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-zinc-800" />
              </div>
              <div>
                <label className="block mb-1 font-bold">Broadcast Target Group</label>
                <select id="select-notice-target" name="targetAudience" className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-zinc-805">
                  <option value="all">Everyone (All Portals)</option>
                  <option value="teachers">Teachers Only</option>
                  <option value="students">Students Only</option>
                  <option value="parents">Guardians Only</option>
                </select>
              </div>
              <div>
                <label className="block mb-1 font-bold">Content Text Body</label>
                <textarea id="input-notice-content" name="content" rows={3} required className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-zinc-808" />
              </div>
              <button id="submit-notice-btn" type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 font-extrabold tracking-wide uppercase py-2 text-white rounded">
                Broadcast Now
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 8. CREATE ASSIGNMENT MODAL */}
      {showAddAssignment && (
        <div id="modal-add-homework" className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl border border-zinc-205 max-w-sm w-full p-6 space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-extrabold text-sm text-zinc-950 uppercase tracking-widest">Issue Homework Assignment</h3>
              <button onClick={() => setShowAddAssignment(false)} className="text-zinc-400">✕</button>
            </div>
            <form
              id="form-add-homework"
              onSubmit={e => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                createAssignment({
                  title: fd.get('title') as string,
                  description: fd.get('description') as string,
                  classId: fd.get('classId') as string,
                  subjectId: fd.get('subjectId') as string,
                  dueDate: fd.get('dueDate') as string
                });
                setShowAddAssignment(false);
                alert("Activity published. Class streams will receive dashboard warnings directly.");
              }}
              className="space-y-4 text-xs font-semibold text-zinc-650"
            >
              <div>
                <label className="block mb-1 font-bold">Homework title</label>
                <input id="input-homework-title" name="title" required className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-zinc-800" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1 font-bold">Class Scope</label>
                  <select id="select-homework-class" name="classId" className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-zinc-808">
                    {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block mb-1 font-bold">Subject Course</label>
                  <select id="select-homework-subject" name="subjectId" className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-zinc-808">
                    {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block mb-1 font-bold">Task Description</label>
                <textarea id="input-homework-desc" name="description" rows={3} required className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-zinc-808" />
              </div>
              <div>
                <label className="block mb-1 font-bold">Due Deadline Date</label>
                <input id="input-homework-due" name="dueDate" type="date" required className="w-full bg-zinc-50 border border-zinc-250 p-2 rounded text-zinc-808" />
              </div>
              <button id="submit-homework-btn" type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 font-extrabold tracking-wide uppercase py-2 text-white rounded">
                Issue Assignment
              </button>
            </form>
          </div>
        </div>
      )}

      {/* PRINTABLE DYNAMIC COMPONENT 1: STUDENT ID CARD VIEW */}
      {selectedStudentForID && (
        <div id="modal-id-card" className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl border border-zinc-200 max-w-sm w-full p-6 space-y-6">
            <div className="flex justify-between items-center border-b pb-3 select-none">
              <span className="font-extrabold text-[10px] text-zinc-950 uppercase tracking-widest">Identification Card standard</span>
              <button onClick={() => setSelectedStudentForID(null)} className="text-zinc-400 hover:text-zinc-600 font-bold">✕</button>
            </div>

            {/* Simulated Card Block */}
            <div id="id-card-element" className="w-full aspect-[1.58] bg-zinc-950 text-white rounded-2xl p-4 flex flex-col justify-between border-2 border-zinc-800 shadow-xl overflow-hidden relative">
              <div className="absolute right-0 top-0 translate-x-4 -translate-y-4 w-28 h-28 bg-emerald-500/10 rounded-full blur-xl" />
              
              <div className="flex justify-between items-start z-10">
                <div className="flex items-center gap-2">
                  <span className="text-sm">{settings.logoUrl}</span>
                  <div>
                    <h5 className="font-extrabold text-[10px] tracking-wide leading-none">{settings.schoolName}</h5>
                    <span className="text-[7px] text-zinc-400 font-mono tracking-widest uppercase">Student Id Card</span>
                  </div>
                </div>
                <span className="text-[6px] font-mono bg-zinc-800 px-1.5 py-0.5 rounded tracking-widest text-emerald-400">ACTIVE</span>
              </div>

              <div className="flex gap-3 items-center z-10 my-1">
                <img
                  src={selectedStudentForID.photoUrl || 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80'}
                  alt={selectedStudentForID.name}
                  className="w-12 h-12 rounded-lg object-cover border border-zinc-800 shrink-0 bg-white"
                />
                <div className="space-y-0.5">
                  <h4 className="font-extrabold text-xs tracking-tight text-white">{selectedStudentForID.name}</h4>
                  <p className="text-[8px] text-zinc-400 font-mono leading-none">ID/ADMISSION: <span className="font-bold text-zinc-100">{selectedStudentForID.id}</span></p>
                  <p className="text-[8px] text-zinc-400 leading-none">CLASS STREAM: <span className="font-semibold text-zinc-100">{selectedStudentForID.classId.toUpperCase()} • Arm A</span></p>
                  <p className="text-[8px] text-zinc-400 leading-none">MEDICAL NOTES: <span className="font-semibold text-zinc-100 text-[7px] italic truncate w-24 block">{selectedStudentForID.medicalInfo}</span></p>
                </div>
              </div>

              <div className="flex justify-between items-end z-10 border-t border-zinc-800/60 pt-2 text-[6px] font-mono text-zinc-405">
                <span>ISSUED: 2026/2027</span>
                <span className="text-[8px] tracking-widest opacity-80 select-none">||||||| | ||||| | ||</span>
              </div>
            </div>

            <button
              id="print-id-card-btn"
              onClick={() => {
                window.print();
              }}
              className="w-full flex items-center justify-center gap-2 bg-zinc-950 text-white font-bold text-xs uppercase tracking-wider py-2.5 rounded-xl cursor-copy hover:bg-zinc-800"
            >
              <Printer size={14} /> Print ID Badge
            </button>
          </div>
        </div>
      )}

      {/* PRINTABLE DYNAMIC COMPONENT 2: STUDENT TERM REPORT CARD */}
      {activeReportCard && (
        <div id="modal-report-card" className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl border border-zinc-200 max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-6">
            <div className="flex justify-between items-center border-b pb-3 select-none">
              <h3 className="font-extrabold text-sm text-zinc-950 uppercase tracking-widest">Academic Report Card Transcript</h3>
              <button onClick={() => setActiveReportCard(null)} className="text-zinc-400 hover:text-zinc-600 font-bold">✕</button>
            </div>

            {/* Printable Frame Area */}
            <div id="report-card-element" className="space-y-6 bg-white p-4 border border-zinc-200 rounded-xl">
              <div className="flex justify-between items-start border-b border-zinc-300 pb-4">
                <div>
                  <h4 className="text-sm font-extrabold text-zinc-950 uppercase">{settings.schoolName}</h4>
                  <p className="text-[10px] text-zinc-500 font-mono tracking-wide">ACADEMIC STATEMENT OFFICE</p>
                  <p className="text-[9px] text-zinc-400 mt-1 font-mono">CYCLE: {settings.currentSession} | TERM: {settings.currentTerm}</p>
                </div>
                <div className="text-right">
                  <span className="text-[8px] font-mono font-bold uppercase tracking-widest bg-zinc-150 border px-2 py-0.5 rounded text-zinc-600">Official statement</span>
                </div>
              </div>

              {/* BIO INFO */}
              <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-zinc-600">
                <div>
                  <span className="text-[9px] text-zinc-400 block uppercase font-bold text-zinc-400">Student Name</span>
                  <span className="text-zinc-900 font-extrabold">{activeReportCard.name}</span>
                </div>
                <div>
                  <span className="text-[9px] text-zinc-400 block uppercase font-bold text-zinc-400">Admission ID No</span>
                  <span className="text-zinc-900 font-extrabold font-mono">{activeReportCard.id}</span>
                </div>
              </div>

              {/* APPROVED LIST */}
              <div className="border border-zinc-250 rounded-xl overflow-hidden font-bold">
                <table className="w-full text-left text-[11px] border-collapse">
                  <thead>
                    <tr className="bg-zinc-50 border-b border-zinc-200 uppercase font-mono text-[9px] text-zinc-400">
                      <th className="p-3">Course / Syllabus</th>
                      <th className="p-3 text-center">CA Grades (40)</th>
                      <th className="p-3 text-center">Final Exam (60)</th>
                      <th className="p-3 text-center">Total (100)</th>
                      <th className="p-3 text-end">Grade Point</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200">
                    {results
                      .filter(r => r.studentId === activeReportCard.id && r.approved)
                      .map(g => {
                        const sObj = subjects.find(s => s.id === g.subjectId);
                        return (
                          <tr key={g.id}>
                            <td className="p-3 text-zinc-700 font-extrabold">{sObj?.name}</td>
                            <td className="p-3 text-center font-mono">{g.continuousAssessment}</td>
                            <td className="p-3 text-center font-mono">{g.examScore}</td>
                            <td className="p-3 text-center font-mono text-zinc-950 font-extrabold">{g.totalScore}</td>
                            <td className="p-3 text-end font-bold text-emerald-650">{g.grade}</td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>

              {/* STATEMENT FOOTER METRICS */}
              <div className="grid grid-cols-3 gap-2 text-center text-[10px] tracking-tight bg-zinc-50 p-3.5 border border-zinc-200 rounded-xl font-bold">
                <div>
                  <span className="text-zinc-400 uppercase tracking-wider block">Computed GPA Rank</span>
                  <span className="text-zinc-900 text-xs font-mono">{activeReportCard.gpa || '0.00'} / 4.00</span>
                </div>
                <div>
                  <span className="text-zinc-400 uppercase tracking-wider block">Attendance Rate</span>
                  <span className="text-zinc-900 text-xs font-mono">{activeReportCard.attendanceRate}% compliance</span>
                </div>
                <div>
                  <span className="text-zinc-400 uppercase tracking-wider block">Verification Stamp</span>
                  <span className="text-zinc-900 text-xs block text-emerald-600 font-extrabold uppercase">APPROVED BY BOARD</span>
                </div>
              </div>
            </div>

            <button
              id="print-report-card-btn"
              onClick={() => {
                window.print();
              }}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 font-bold text-xs uppercase tracking-wider py-2.5 rounded-xl cursor-copy text-white"
            >
              <Printer size={14} /> Print Report Transcript
            </button>
          </div>
        </div>
      )}

      {/* PRINTABLE DYNAMIC COMPONENT 3: FINANCIAL BURSARY RECEIPT */}
      {activeReceipt && (
        <div id="modal-finance-receipt" className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl border border-zinc-200 max-w-sm w-full p-6 space-y-6 animate-scale-up">
            <div className="flex justify-between items-center border-b pb-3 select-none">
              <span className="font-extrabold text-[10px] text-zinc-950 uppercase tracking-widest">Billing Receipt statement</span>
              <button onClick={() => setActiveReceipt(null)} className="text-zinc-400 hover:text-zinc-600 font-bold">✕</button>
            </div>

            {/* Receipt container strictly printable styling */}
            <div id="receipt-statement-element" className="bg-white p-4 border border-zinc-200 rounded-xl space-y-4 text-xs font-semibold text-zinc-600 font-mono">
              <div className="text-center space-y-1">
                <span className="text-2xl block">{settings.logoUrl}</span>
                <h4 className="font-extrabold text-zinc-950 uppercase text-xs leading-none">{settings.schoolName}</h4>
                <p className="text-[8px] text-zinc-400 uppercase tracking-widest">Official Bursary Invoice Statement</p>
                <div className="text-[7px] text-zinc-400">STMT ID: {activeReceipt.receiptNo}</div>
              </div>

              <div className="border-t border-zinc-150 pt-3 space-y-2">
                <div className="flex justify-between">
                  <span className="text-zinc-400 uppercase text-[9px] font-bold">Student admission No</span>
                  <span className="text-zinc-900 font-extrabold">{activeReceipt.studentId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400 uppercase text-[9px] font-bold">Payment Category</span>
                  <span className="text-zinc-900 font-extrabold font-sans text-right">{activeReceipt.purpose}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400 uppercase text-[9px] font-bold">Term cycle</span>
                  <span className="text-zinc-900 font-extrabold font-sans text-right">{activeReceipt.term}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400 uppercase text-[9px] font-bold">Authorization Date</span>
                  <span className="text-zinc-900 font-extrabold">{activeReceipt.paymentDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400 uppercase text-[9px] font-bold">Source Method</span>
                  <span className="text-zinc-900 font-extrabold">{activeReceipt.method.toUpperCase()}</span>
                </div>
              </div>

              <div className="border-t-2 border-zinc-950/20 pt-3 flex justify-between items-center text-sm font-extrabold text-zinc-950">
                <span className="uppercase text-[10px] font-bold">Collected Aggregate</span>
                <span className="text-[15px] font-bold">{settings.currency}{activeReceipt.amountPaid.toLocaleString()}</span>
              </div>

              <div className="text-center text-[8px] text-zinc-400 border-t border-zinc-100 pt-3">
                ⚠️ Payments are final. Verified ledger stamp authorization automatically registered to local secure databases.
              </div>
            </div>

            <button
              id="print-receipt-btn"
              onClick={() => {
                window.print();
              }}
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 font-bold text-xs uppercase tracking-wider py-2.5 rounded-xl cursor-copy text-white"
            >
              <Printer size={14} /> Print Receipt Slip
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <SMSProvider>
      <SMSAppContent />
    </SMSProvider>
  );
}
