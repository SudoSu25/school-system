import React, { useState, useEffect } from 'react';
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  TrendingUp, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  ClipboardCheck,
  MessageSquare,
  CreditCard,
  Library
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  AreaChart, 
  Area 
} from 'recharts';
import { UserProfile } from '../types';
import { cn } from '../lib/utils';

const data = [
  { name: 'Jan', attendance: 85, fees: 45000 },
  { name: 'Feb', attendance: 88, fees: 52000 },
  { name: 'Mar', attendance: 92, fees: 48000 },
  { name: 'Apr', attendance: 90, fees: 61000 },
  { name: 'May', attendance: 94, fees: 55000 },
  { name: 'Jun', attendance: 91, fees: 59000 },
];

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  icon: React.ElementType;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, isPositive, icon: Icon, color }) => (
  <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between mb-4">
      <div className={cn("p-3 rounded-xl", color)}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div className={cn(
        "flex items-center gap-1 text-sm font-medium",
        isPositive ? "text-emerald-600" : "text-rose-600"
      )}>
        {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingUp className="w-4 h-4 rotate-180" />}
        {change}
      </div>
    </div>
    <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{value}</p>
  </div>
);

const Dashboard: React.FC<{ user: UserProfile }> = ({ user }) => {
  const [stats, setStats] = useState({
    totalStudents: "0",
    averageAttendance: "0%",
    feeCollection: "$0",
    activeCourses: 0,
  });

  useEffect(() => {
    fetch('/api/stats')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error('Error fetching stats:', err));
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Welcome back, {user.displayName.split(' ')[0]}! 👋
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Here's what's happening in your school today.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <Calendar className="w-4 h-4" />
            Academic Calendar
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-sm font-medium text-white shadow-sm transition-colors">
            Generate Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Students" 
          value={stats.totalStudents.toString()} 
          change="+12%" 
          isPositive={true} 
          icon={Users} 
          color="bg-indigo-600" 
        />
        <StatCard 
          title="Average Attendance" 
          value={stats.averageAttendance} 
          change="+2.4%" 
          isPositive={true} 
          icon={CheckCircle2} 
          color="bg-emerald-600" 
        />
        <StatCard 
          title="Fee Collection" 
          value={stats.feeCollection} 
          change="-5.1%" 
          isPositive={false} 
          icon={TrendingUp} 
          color="bg-amber-600" 
        />
        <StatCard 
          title="Active Courses" 
          value={stats.activeCourses.toString()} 
          change="+4" 
          isPositive={true} 
          icon={BookOpen} 
          color="bg-purple-600" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Attendance & Revenue Trends</h3>
            <select className="bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-sm px-3 py-1.5 focus:ring-2 focus:ring-indigo-500">
              <option>Last 6 Months</option>
              <option>Last Year</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorFees" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="fees" stroke="#4f46e5" fillOpacity={1} fill="url(#colorFees)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Upcoming Events</h3>
          <div className="space-y-4">
            {[
              { title: 'Mid-term Exams', date: 'Oct 12, 2026', time: '09:00 AM', type: 'Exam', color: 'bg-rose-100 text-rose-700' },
              { title: 'Parent Teacher Meeting', date: 'Oct 15, 2026', time: '02:30 PM', type: 'Meeting', color: 'bg-indigo-100 text-indigo-700' },
              { title: 'Annual Sports Day', date: 'Oct 20, 2026', time: '08:00 AM', type: 'Event', color: 'bg-emerald-100 text-emerald-700' },
              { title: 'Staff Training', date: 'Oct 22, 2026', time: '10:00 AM', type: 'Staff', color: 'bg-amber-100 text-amber-700' },
            ].map((event, i) => (
              <div key={i} className="flex gap-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group">
                <div className="flex flex-col items-center justify-center w-12 h-12 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                  <span className="text-xs font-bold uppercase">{event.date.split(' ')[0]}</span>
                  <span className="text-lg font-bold leading-none">{event.date.split(' ')[1].replace(',', '')}</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">{event.title}</h4>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <Clock className="w-3 h-3" />
                      {event.time}
                    </span>
                    <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider", event.color)}>
                      {event.type}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 text-sm font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors">
            View All Events
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Activity</h3>
            <button className="text-sm text-indigo-600 font-medium">View All</button>
          </div>
          <div className="space-y-6">
            {[
              { user: 'Sarah Jenkins', action: 'marked attendance for Class 10-A', time: '10 mins ago', icon: CheckCircle2, color: 'text-emerald-500' },
              { user: 'Robert Fox', action: 'uploaded new study material for Physics', time: '25 mins ago', icon: BookOpen, color: 'text-indigo-500' },
              { user: 'System', action: 'generated 124 monthly fee invoices', time: '1 hour ago', icon: AlertCircle, color: 'text-amber-500' },
              { user: 'Principal', action: 'approved leave request for John Doe', time: '2 hours ago', icon: Users, color: 'text-purple-500' },
            ].map((activity, i) => (
              <div key={i} className="flex gap-4">
                <div className={cn("mt-1", activity.color)}>
                  <activity.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    <span className="font-bold text-slate-900 dark:text-white">{activity.user}</span> {activity.action}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Add Student', icon: Users, color: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400' },
              { label: 'Mark Attendance', icon: ClipboardCheck, color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400' },
              { label: 'Schedule Exam', icon: GraduationCap, color: 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400' },
              { label: 'Post Announcement', icon: MessageSquare, color: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400' },
              { label: 'Create Invoice', icon: CreditCard, color: 'bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400' },
              { label: 'Library Issue', icon: Library, color: 'bg-cyan-50 text-cyan-600 dark:bg-cyan-900/20 dark:text-cyan-400' },
            ].map((action, i) => (
              <button key={i} className={cn(
                "flex flex-col items-center justify-center p-4 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]",
                action.color
              )}>
                <action.icon className="w-6 h-6 mb-2" />
                <span className="text-sm font-bold">{action.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
