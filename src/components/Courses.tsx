import { BookOpen, CheckCircle, MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useState } from 'react';

export default function Courses() {
  const { courses, setActiveView, viewCourse } = useApp();
  const [filter, setFilter] = useState<'All' | 'In Progress' | 'Completed'>('All');

  const filteredCourses = courses.filter(
    (course) => filter === 'All' || course.status === filter
  );

  return (
    <div className="flex-1 bg-gray-50 overflow-auto">
      <div className="p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">My Courses</h2>
            <p className="text-gray-600 mt-1">Track your learning progress</p>
          </div>

          <div className="flex bg-white p-1 rounded-lg border border-gray-200 shadow-sm">
            {(['All', 'In Progress', 'Completed'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${filter === f
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-50'
                  }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200 flex flex-col"
            >
              <div
                onClick={() => viewCourse(course.id)}
                className="h-40 overflow-hidden bg-gradient-to-br from-blue-500 to-blue-600 relative group cursor-pointer"
              >
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black bg-opacity-10 group-hover:bg-opacity-20 transition-all" />
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-start justify-between mb-3">
                  <h3
                    onClick={() => viewCourse(course.id)}
                    className="text-lg font-bold text-gray-900 line-clamp-2 cursor-pointer hover:text-blue-600 transition-colors"
                  >
                    {course.title}
                  </h3>
                  {course.status === 'Completed' && (
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 ml-2" />
                  )}
                </div>

                <p className="text-sm text-gray-600 mb-4 flex items-center">
                  <span className="font-medium mr-1">Instructor:</span> {course.instructor}
                </p>

                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <BookOpen className="w-4 h-4 mr-2" />
                  <span>{course.completedLessons} / {course.totalLessons} Lessons</span>
                </div>

                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Progress</span>
                    <span className="text-sm font-bold text-blue-600">{course.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${course.status === 'Completed' ? 'bg-green-500' : 'bg-blue-600'
                        }`}
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>

                <div className="mt-auto grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setActiveView('chat')}
                    className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Message
                  </button>
                  <button
                    onClick={() => viewCourse(course.id)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                  >
                    {course.status === 'Completed' ? 'Review' : 'Continue'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
