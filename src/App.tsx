/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { UserProfile, UserRole } from './types';
import DashboardLayout from './components/layout/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Students from './pages/Students';

// Mock user for initial development
const MOCK_USER: UserProfile = {
  id: '1',
  tenantId: 'school-1',
  email: 'admin@eduforge.com',
  role: 'SUPER_ADMIN',
  displayName: 'Alexander Pierce',
  photoURL: 'https://i.pravatar.cc/150?u=alexander',
};

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for saved user in local storage
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (role: UserRole) => {
    const loggedInUser: UserProfile = {
      ...MOCK_USER,
      role,
      displayName: role === 'STUDENT' ? 'Alice Johnson' : 
                   role === 'TEACHER' ? 'Sarah Jenkins' : 
                   role === 'PRINCIPAL' ? 'Dr. Robert Fox' : 'Alexander Pierce',
      photoURL: `https://i.pravatar.cc/150?u=${role.toLowerCase()}`,
    };
    setUser(loggedInUser);
    localStorage.setItem('user', JSON.stringify(loggedInUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-indigo-600/20 border-t-indigo-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/login" 
          element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/dashboard" replace />} 
        />
        
        <Route 
          path="/" 
          element={user ? <DashboardLayout user={user} onLogout={handleLogout} /> : <Navigate to="/login" replace />}
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard user={user!} />} />
          <Route path="students" element={<Students />} />
          
          {/* Placeholder routes for other modules */}
          <Route path="teachers" element={<div className="p-8 text-center"><h2 className="text-2xl font-bold">Teacher Management Coming Soon</h2></div>} />
          <Route path="academic" element={<div className="p-8 text-center"><h2 className="text-2xl font-bold">Academic Management Coming Soon</h2></div>} />
          <Route path="attendance" element={<div className="p-8 text-center"><h2 className="text-2xl font-bold">Attendance System Coming Soon</h2></div>} />
          <Route path="exams" element={<div className="p-8 text-center"><h2 className="text-2xl font-bold">Examination & Grading Coming Soon</h2></div>} />
          <Route path="lms" element={<div className="p-8 text-center"><h2 className="text-2xl font-bold">Learning Management System Coming Soon</h2></div>} />
          <Route path="fees" element={<div className="p-8 text-center"><h2 className="text-2xl font-bold">Fee & Finance Management Coming Soon</h2></div>} />
          <Route path="communication" element={<div className="p-8 text-center"><h2 className="text-2xl font-bold">Communication Hub Coming Soon</h2></div>} />
          <Route path="library" element={<div className="p-8 text-center"><h2 className="text-2xl font-bold">Library Management Coming Soon</h2></div>} />
          <Route path="transport" element={<div className="p-8 text-center"><h2 className="text-2xl font-bold">Transport Management Coming Soon</h2></div>} />
          <Route path="settings" element={<div className="p-8 text-center"><h2 className="text-2xl font-bold">System Settings Coming Soon</h2></div>} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

