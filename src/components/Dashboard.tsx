import { TrendingUp, Award, Clock, Target } from 'lucide-react';
import PerformanceInsights from './PerformanceInsights';

export default function Dashboard() {
  const stats = [
    { label: 'Enrolled Courses', value: '6', icon: Target, color: 'bg-blue-500' },
    { label: 'Completed', value: '4', icon: Award, color: 'bg-green-500' },
    { label: 'In Progress', value: '2', icon: Clock, color: 'bg-orange-500' },
    { label: 'Average Score', value: '88%', icon: TrendingUp, color: 'bg-purple-500' },
  ];

  const recentActivity = [
    { course: 'Advanced Algorithms', activity: 'Completed Assignment 3', time: '2 hours ago' },
    { course: 'Data Structures', activity: 'Watched Lecture 12', time: '5 hours ago' },
    { course: 'Web Development', activity: 'Submitted Project', time: '1 day ago' },
  ];

  return (
    <div className="flex-1 bg-gray-50 overflow-auto">
      <div className="p-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
          <p className="text-gray-600 mt-1">Welcome back, Maleesha! Here's your learning overview</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <div className={`${stat.color} p-3 rounded-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <PerformanceInsights />
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h3>
            <div className="space-y-4">
              {recentActivity.map((item, index) => (
                <div key={index} className="pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                  <p className="font-medium text-gray-900 text-sm mb-1">{item.course}</p>
                  <p className="text-sm text-gray-600 mb-1">{item.activity}</p>
                  <p className="text-xs text-gray-400">{item.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
