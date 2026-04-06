import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  Calendar, 
  ClipboardCheck, 
  GraduationCap, 
  CreditCard, 
  MessageSquare, 
  Library, 
  Bus, 
  Settings, 
  LogOut 
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { UserRole } from '../../types';

interface SidebarProps {
  role: UserRole;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ role, onLogout }) => {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard', roles: ['SUPER_ADMIN', 'PRINCIPAL', 'TEACHER', 'STUDENT', 'PARENT', 'STAFF'] },
    { icon: Users, label: 'Students', path: '/students', roles: ['SUPER_ADMIN', 'PRINCIPAL', 'TEACHER', 'STAFF'] },
    { icon: Users, label: 'Teachers', path: '/teachers', roles: ['SUPER_ADMIN', 'PRINCIPAL'] },
    { icon: BookOpen, label: 'Academic', path: '/academic', roles: ['SUPER_ADMIN', 'PRINCIPAL', 'TEACHER'] },
    { icon: ClipboardCheck, label: 'Attendance', path: '/attendance', roles: ['PRINCIPAL', 'TEACHER', 'STUDENT', 'PARENT'] },
    { icon: GraduationCap, label: 'Exams', path: '/exams', roles: ['PRINCIPAL', 'TEACHER', 'STUDENT', 'PARENT'] },
    { icon: BookOpen, label: 'LMS', path: '/lms', roles: ['TEACHER', 'STUDENT'] },
    { icon: CreditCard, label: 'Fees', path: '/fees', roles: ['PRINCIPAL', 'PARENT', 'STAFF'] },
    { icon: MessageSquare, label: 'Communication', path: '/communication', roles: ['SUPER_ADMIN', 'PRINCIPAL', 'TEACHER', 'STUDENT', 'PARENT'] },
    { icon: Library, label: 'Library', path: '/library', roles: ['PRINCIPAL', 'TEACHER', 'STUDENT', 'STAFF'] },
    { icon: Bus, label: 'Transport', path: '/transport', roles: ['PRINCIPAL', 'PARENT', 'STAFF'] },
    { icon: Settings, label: 'Settings', path: '/settings', roles: ['SUPER_ADMIN', 'PRINCIPAL'] },
  ];

  const filteredItems = menuItems.filter(item => item.roles.includes(role));

  return (
    <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col h-screen sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
          E
        </div>
        <span className="text-xl font-bold text-slate-900 dark:text-white">EduForge</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {filteredItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
              isActive 
                ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400" 
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            )}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        <button
          onClick={onLogout}
          className="flex items-center gap-3 w-full px-3 py-2 rounded-md text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/10 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
