/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Menu, ShieldCheck, ChevronRight, Bell, CheckCheck, LogOut, LogIn, Cloud, CloudOff } from 'lucide-react';
import { UserRole } from '../types';
import { useSMS } from '../context/SMSContext';

interface NavbarProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  setCurrentTab: (tab: string) => void;
}

export default function Navbar({ collapsed, setCollapsed, setCurrentTab }: NavbarProps) {
  const {
    activeRole,
    setActiveRole,
    settings,
    notifications = [],
    readNotificationIds = [],
    markNotificationAsRead,
    markAllNotificationsAsRead,
    currentUser,
    signInWithGoogle,
    signOut,
    dbSynced
  } = useSMS();

  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Filter notifications relative to current visual simulated role
  const relevantList = (notifications || []).filter(
    n => n.targetRoles === 'all' || (Array.isArray(n.targetRoles) && n.targetRoles.includes(activeRole))
  );

  const unreadList = relevantList.filter(n => !readNotificationIds.includes(n.id));
  const unreadCount = unreadList.length;

  const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setActiveRole(e.target.value as UserRole);
  };

  const rolesObj: { value: UserRole; label: string; color: string }[] = [
    { value: 'super_admin', label: 'Super Admin', color: 'bg-red-500' },
    { value: 'school_owner', label: 'School Owner', color: 'bg-rose-500' },
    { value: 'principal', label: 'Principal', color: 'bg-purple-500' },
    { value: 'vice_principal', label: 'Vice Principal', color: 'bg-indigo-500' },
    { value: 'teacher', label: 'Class Teacher', color: 'bg-emerald-500' },
    { value: 'student', label: 'Student Portal', color: 'bg-blue-500' },
    { value: 'parent', label: 'Guardian Portal', color: 'bg-teal-500' },
    { value: 'accountant', label: 'Bursar Accountant', color: 'bg-amber-500' },
    { value: 'librarian', label: 'Librarian', color: 'bg-cyan-500' },
    { value: 'hostel_manager', label: 'Hostel Manager', color: 'bg-violet-500' },
    { value: 'staff', label: 'Staff Member', color: 'bg-neutral-500' }
  ];

  const currentRoleObj = rolesObj.find(r => r.value === activeRole);

  return (
    <header id="app-nav" className="h-16 border-b border-zinc-200 bg-white flex items-center justify-between px-6 sticky top-0 z-40 select-none">
      {/* Off-canvas collapse controls */}
      <div className="flex items-center gap-4">
        <button
          id="btn-sidebar-collapse"
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 px-2 rounded-lg hover:bg-zinc-100 text-zinc-600 transition-colors"
        >
          <Menu size={20} />
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xl">{settings.logoUrl || '🏆'}</span>
          <span className="font-semibold text-zinc-950 font-serif leading-none tracking-wide text-base hidden sm:inline">
            {settings.schoolName}
          </span>
          <span className="text-zinc-300 font-light hidden sm:inline font-mono">/</span>
          <span className="text-[11px] font-mono font-medium rounded-full bg-zinc-100 border border-zinc-200 px-2.5 py-0.5 text-zinc-600">
            {settings.currentSession} • {settings.currentTerm}
          </span>
          <span className="text-zinc-350 font-light hidden sm:inline font-mono">/</span>
          {dbSynced ? (
            <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-emerald-700 rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5" title="Connected to Google Firebase Cloud Database">
              <Cloud size={10} className="text-emerald-600" />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse hidden sm:inline-block" />
              Cloud Sync
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[10px] font-mono font-medium text-zinc-500 rounded-full bg-zinc-50 border border-zinc-200 px-2 py-0.5" title="Operating with local persistence fallback">
              <CloudOff size={10} className="text-zinc-400" />
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 hidden sm:inline-block" />
              Local DB
            </span>
          )}
        </div>
      </div>

      {/* Role Management Simulation Panel */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 border border-zinc-200 bg-zinc-50/50 shadow-sm pl-2.5 pr-1 py-1 rounded-full text-xs">
          <ShieldCheck size={14} className="text-emerald-600 shrink-0" />
          <span className="text-zinc-600 font-medium hidden md:inline">Simulating Portal:</span>
          <div className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${currentRoleObj?.color || 'bg-emerald-500'}`} />
            <select
              id="select-portal-role"
              value={activeRole}
              onChange={handleRoleChange}
              className="bg-transparent font-semibold text-zinc-800 pr-4 py-0 focus:outline-none cursor-pointer border-none"
            >
              {rolesObj.map(role => (
                <option key={role.value} value={role.value}>
                  {role.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Real-time In-App Notifications Bell */}
        <div className="relative">
          <button
            id="btn-notifications-bell"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="p-2 rounded-full hover:bg-zinc-100 text-zinc-650 transition-colors relative flex items-center justify-center cursor-pointer"
            title="Notification Center"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-rose-600 text-[9px] font-extrabold text-white rounded-full flex items-center justify-center animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          {dropdownOpen && (
            <div id="dropdown-notifications-panel" className="absolute right-0 mt-3.5 w-80 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 text-xs overflow-hidden animate-fade-in animate-slide-up">
              <div className="p-3 border-b border-slate-100 bg-slate-50 flex items-center justify-between select-none">
                <span className="font-bold text-slate-800">In-App Alerts</span>
                {unreadCount > 0 && (
                  <button
                    onClick={() => markAllNotificationsAsRead()}
                    className="flex items-center gap-1 text-[10px] text-emerald-600 hover:text-emerald-700 font-bold font-mono transition-colors cursor-pointer"
                  >
                    <CheckCheck size={12} /> Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                {relevantList.length === 0 ? (
                  <div className="p-8 text-center text-slate-400 select-none">
                    No notifications target your simulated role profile.
                  </div>
                ) : (
                  relevantList.slice(0, 5).map(notif => {
                    const isUnread = !readNotificationIds.includes(notif.id);
                    let leftBorderColor = 'border-l-indigo-500';
                    let categoryIconEmoji = '📢';
                    if (notif.category === 'urgent') {
                      leftBorderColor = 'border-l-rose-500';
                      categoryIconEmoji = '🚨';
                    } else if (notif.category === 'alert') {
                      leftBorderColor = 'border-l-amber-400';
                      categoryIconEmoji = '⚠️';
                    }

                    return (
                      <div
                        key={notif.id}
                        onClick={() => {
                          markNotificationAsRead(notif.id);
                        }}
                        className={`p-3 border-l-4 ${leftBorderColor} hover:bg-slate-50/85 flex items-start gap-2 cursor-pointer transition-colors ${
                          isUnread ? 'bg-indigo-50/20' : ''
                        }`}
                      >
                        <span className="text-sm shrink-0 mt-0.5">{categoryIconEmoji}</span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1.5">
                            <h4 className={`font-bold overflow-hidden text-ellipsis whitespace-nowrap text-slate-800 ${isUnread ? 'text-slate-900' : 'text-slate-500 font-medium'}`}>
                              {notif.title}
                            </h4>
                            {isUnread && (
                              <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full shrink-0" />
                            )}
                          </div>
                          <p className="text-[11px] text-slate-600 line-clamp-2 mt-0.5 whitespace-pre-line leading-relaxed font-sans">
                            {notif.content}
                          </p>
                          <div className="flex items-center justify-between text-[8px] text-slate-400 font-mono mt-1.5 select-none">
                            <span className="truncate max-w-[120px]">By: {notif.senderName}</span>
                            <span>{notif.createdAt}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <button
                onClick={() => {
                  setCurrentTab('announcements');
                  setDropdownOpen(false);
                }}
                className="w-full text-center py-2.5 bg-slate-50 border-t border-slate-100 hover:bg-slate-100 font-bold text-emerald-600 hover:text-emerald-700 transition-colors block text-xs cursor-pointer font-sans"
              >
                View Full Noticeboard
              </button>
            </div>
          )}
        </div>

        {/* Google Authentication user profile or Connect DB login trigger */}
        <div className="flex items-center gap-2 border-l border-zinc-200 pl-3">
          {currentUser ? (
            <div className="flex items-center gap-2">
              <img
                src={currentUser.photoURL || `https://api.dicebear.com/7.x/initials/svg?seed=${currentUser.displayName || 'User'}`}
                alt={currentUser.displayName || 'User Profile'}
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-full border border-zinc-300 object-cover pointer-events-none"
              />
              <div className="hidden lg:flex flex-col text-left">
                <span className="text-[11px] font-bold text-zinc-900 leading-none">
                  {currentUser.displayName || currentUser.email?.split('@')[0]}
                </span>
                <span className="text-[9px] text-zinc-500 font-mono mt-0.5 leading-none">
                  {currentUser.email === 'abubakarsinfas@gmail.com' ? 'Super Admin' : 'Cloud Connected'}
                </span>
              </div>
              <button
                onClick={signOut}
                title="Sign out of Firebase Cloud"
                className="p-1 px-1.5 rounded-lg hover:bg-rose-50 text-rose-600 transition-colors cursor-pointer"
              >
                <LogOut size={13} />
              </button>
            </div>
          ) : (
            <button
              onClick={signInWithGoogle}
              className="flex items-center gap-1.5 bg-zinc-950 hover:bg-zinc-850 px-3 py-1.5 rounded-full text-[11px] font-bold text-white transition-all cursor-pointer shadow-sm hover:scale-[1.02]"
              title="Connect and synchronize with real-time Google Cloud Database"
            >
              <LogIn size={11} />
              <span>Connect DB</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
