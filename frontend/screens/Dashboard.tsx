
import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, ResponsiveContainer, XAxis, Tooltip, Cell } from 'recharts';
import { FEATURED_BOOKS } from '../constants';

const activityData = [
  { name: 'Mon', value: 40 },
  { name: 'Tue', value: 70 },
  { name: 'Wed', value: 95 },
  { name: 'Thu', value: 55 },
  { name: 'Fri', value: 80 },
  { name: 'Sat', value: 30 },
  { name: 'Sun', value: 45 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-2xl font-bold dark:text-white">Welcome back, Sovann! 👋</h1>
          <p className="text-slate-500 text-sm">You've read 120 pages this week. Keep it up!</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="relative p-2 rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark text-slate-600 dark:text-slate-300">
            <span className="material-icons-round">notifications</span>
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full ring-2 ring-white dark:ring-surface-dark"></span>
          </button>
          <img className="w-10 h-10 rounded-full border-2 border-primary/20" src="https://picsum.photos/100/100?random=10" alt="Avatar" />
        </div>
      </header>

      <div className="grid grid-cols-12 gap-6">
        {/* Quick Stats */}
        <div className="col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl border border-slate-200 dark:border-border-dark">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-500 text-sm font-medium">Total Books</span>
              <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center">
                <span className="material-icons-round text-sm">menu_book</span>
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl font-bold dark:text-white">24</h3>
              <span className="text-emerald-500 text-xs font-medium">+2</span>
            </div>
          </div>
          <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl border border-slate-200 dark:border-border-dark">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-500 text-sm font-medium">Reading Streak</span>
              <div className="w-8 h-8 rounded-lg bg-orange-100 dark:bg-orange-900/30 text-orange-600 flex items-center justify-center">
                <span className="material-icons-round text-sm">local_fire_department</span>
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl font-bold dark:text-white">12 days</h3>
            </div>
          </div>
          <div className="bg-white dark:bg-surface-dark p-6 rounded-2xl border border-slate-200 dark:border-border-dark">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-500 text-sm font-medium">Hours Read</span>
              <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-600 flex items-center justify-center">
                <span className="material-icons-round text-sm">schedule</span>
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl font-bold dark:text-white">86.5</h3>
            </div>
          </div>
        </div>

        {/* Activity Chart */}
        <div className="col-span-12 lg:col-span-7 bg-white dark:bg-surface-dark p-8 rounded-2xl border border-slate-200 dark:border-border-dark">
          <h3 className="font-bold text-lg mb-8 dark:text-white">Reading Activity</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activityData}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{backgroundColor: '#1a2233', border: 'none', borderRadius: '8px', color: '#fff'}}
                />
                <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                  {activityData.map((entry, index) => (
                    <Cell key={index} fill={entry.name === 'Wed' ? '#135bec' : '#135bec33'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Continue Reading */}
        <div className="col-span-12 lg:col-span-5 bg-white dark:bg-surface-dark p-8 rounded-2xl border border-slate-200 dark:border-border-dark overflow-hidden flex flex-col justify-center">
          <div className="flex gap-4 items-center">
            <img className="w-24 h-36 object-cover rounded-xl shadow-lg" src={FEATURED_BOOKS[0].coverUrl} alt="C" />
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-primary uppercase tracking-widest">Continue Reading</span>
                <h2 className="text-xl font-bold dark:text-white leading-tight">{FEATURED_BOOKS[0].title}</h2>
                <p className="text-slate-500 text-sm">by {FEATURED_BOOKS[0].author}</p>
              </div>
              <Link to={`/reader/${FEATURED_BOOKS[0].id}`} className="inline-block px-6 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors">
                Resume Reading
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
