/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  LayoutDashboard,
  UserCheck,
  Users,
  BookOpen,
  CalendarDays,
  FileSpreadsheet,
  Wallet,
  BookMarked,
  Home,
  MessageSquare,
  Volume2,
  FolderLock,
  Compass,
  GraduationCap
} from 'lucide-react';
import { UserRole, SchoolSettings } from '../types';

interface SidebarProps {
  activeRole: UserRole;
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  collapsed: boolean;
  settings?: SchoolSettings;
}

export default function Sidebar({ activeRole, currentTab, setCurrentTab, collapsed, settings }: SidebarProps) {
  // Navigation mapping by role capability
  const getNavItems = () => {
    const list = [
      { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard, roles: ['all'] },
      { id: 'students', name: 'Student Registry', icon: GraduationCap, roles: ['super_admin', 'school_owner', 'principal', 'vice_principal', 'staff', 'teacher'] },
      { id: 'teachers', name: 'Faculty Directory', icon: Users, roles: ['super_admin', 'school_owner', 'principal', 'vice_principal', 'staff'] },
      { id: 'classes', name: 'Academic Layout', icon: Compass, roles: ['super_admin', 'school_owner', 'principal', 'vice_principal', 'teacher'] },
      { id: 'attendance', name: 'Daily Attendance', icon: UserCheck, roles: ['super_admin', 'school_owner', 'principal', 'vice_principal', 'teacher', 'staff'] },
      { id: 'grades', name: 'Examination Suite', icon: FileSpreadsheet, roles: ['super_admin', 'school_owner', 'principal', 'vice_principal', 'teacher'] },
      { id: 'fees', name: 'Bursary & Fees', icon: Wallet, roles: ['super_admin', 'school_owner', 'accountant', 'principal'] },
      { id: 'homework', name: 'Class Assignments', icon: BookOpen, roles: ['teacher', 'student'] },
      { id: 'timetable', name: 'Schedules', icon: CalendarDays, roles: ['teacher', 'student', 'super_admin', 'principal'] },
      { id: 'library', name: 'Library Center', icon: BookMarked, roles: ['super_admin', 'librarian', 'student', 'teacher', 'principal'] },
      { id: 'hostel', name: 'Hostel Lodging', icon: Home, roles: ['super_admin', 'hostel_manager', 'student', 'principal'] },
      { id: 'portal', name: 'Portal Section', icon: MessageSquare, roles: ['student', 'parent', 'teacher'] },
      { id: 'announcements', name: 'Broadcasts', icon: Volume2, roles: ['all'] },
      { id: 'settings', name: 'Academy Configs', icon: FolderLock, roles: ['super_admin', 'school_owner', 'principal'] }
    ];

    return list.filter(item => item.roles.includes('all') || item.roles.includes(activeRole));
  };

  const navItems = getNavItems();

  return (
    <aside
      id="app-sidebar"
      className={`bg-zinc-950 text-zinc-100 transition-all duration-300 flex flex-col justify-between border-r border-zinc-800 ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      <div className="flex flex-col h-full py-4 overflow-y-auto">
        {/* Title area */}
        <div className="px-4 mb-6 flex items-center justify-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center font-bold text-lg text-white shadow-md shadow-emerald-900/30 font-sans">
            {(settings?.schoolName || 'Zoom Academy').slice(0, 1)}
          </div>
          {!collapsed && (
            <div className="leading-tight animate-fade-in">
              <h1 className="font-semibold text-sm tracking-wide text-zinc-100">{settings?.schoolName || 'Zoom Academy'}</h1>
              <p className="text-[10px] text-zinc-400 font-mono tracking-wider uppercase">SMS Platform</p>
            </div>
          )}
        </div>

        {/* Navigation list */}
        <nav className="flex-1 space-y-1 px-2">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                id={`sidebar-tab-${item.id}`}
                key={item.id}
                onClick={() => setCurrentTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 relative ${
                  isActive
                    ? 'bg-emerald-600/10 text-emerald-400 outline-none border-l-2 border-emerald-500'
                    : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'
                }`}
              >
                <Icon size={18} className={isActive ? 'text-emerald-400' : 'text-zinc-400'} />
                {!collapsed && <span className="truncate">{item.name}</span>}
                {isActive && collapsed && (
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-emerald-500 rounded-l-full" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Footer with system roles info and developer credit */}
      {!collapsed && (
        <div className="p-4 border-t border-zinc-900 font-mono text-[9px] text-zinc-500 flex flex-col gap-1 select-none">
          <div>DATABASE STATUS: <span className="text-emerald-500">ONLINE</span></div>
          <div>ROLE SECURITY: <span className="text-amber-500 uppercase font-bold">{activeRole}</span></div>
          
          <div className="border-t border-zinc-800 my-1 pb-1" />
          <div className="font-extrabold text-zinc-400 uppercase tracking-widest text-[8px]">Developer Details</div>
          <div className="text-zinc-350 font-sans font-bold">{settings?.developer || 'Abubkar sinfas'}</div>
          <div className="text-zinc-400">{settings?.developerPhone || '08130142154'}</div>
          
          <div className="border-t border-zinc-800 my-1 pb-1" />
          <div className="font-extrabold text-zinc-400 uppercase tracking-widest text-[8px]">School Address</div>
          <div className="text-zinc-400 font-sans font-medium leading-normal normal-case whitespace-normal break-words max-h-16 overflow-y-auto">
            {settings?.address || 'No 36 Alhajin Yara plaza Tashan Dukku Gombe state.'}
          </div>
        </div>
      )}
    </aside>
  );
}
