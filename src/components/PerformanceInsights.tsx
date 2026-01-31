import { TrendingUp, Award, Clock, BookOpen } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function PerformanceInsights() {
    const { analytics } = useApp();

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-lg font-bold text-gray-900">Performance Insights</h3>
                    <p className="text-sm text-gray-500">Real-time academic metrics</p>
                </div>
                <div className="bg-blue-50 p-2 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-blue-600" />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-2 text-gray-600 mb-2">
                        <Award className="w-4 h-4" />
                        <span className="text-sm font-medium">Current GPA</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{analytics.gpa}</p>
                    <p className="text-xs text-green-600 flex items-center mt-1">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        +0.2 this semester
                    </p>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-2 text-gray-600 mb-2">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm font-medium">Attendance</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{analytics.attendance}%</p>
                    <p className="text-xs text-gray-500 mt-1">Target: 80%</p>
                </div>
            </div>

            <div className="space-y-4">
                <div>
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600 flex items-center">
                            <BookOpen className="w-4 h-4 mr-2" />
                            Assignments Completed
                        </span>
                        <span className="text-sm font-bold text-blue-600">
                            {analytics.assignmentsCompleted}/{analytics.totalAssignments}
                        </span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                        <div
                            className="bg-blue-600 h-2 rounded-full transition-all duration-1000"
                            style={{ width: `${(analytics.assignmentsCompleted / analytics.totalAssignments) * 100}%` }}
                        />
                    </div>
                </div>

                <div>
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">Weekly Study Hours</span>
                        <span className="text-xs text-gray-400">Target: 35h</span>
                    </div>
                    <div className="flex items-end justify-between h-16 space-x-1">
                        {analytics.weeklyStudyHours.map((hours, i) => (
                            <div key={i} className="flex flex-col items-center flex-1">
                                <div
                                    className={`w-full rounded-t-sm transition-all duration-500 ${hours >= 5 ? 'bg-blue-500' : 'bg-blue-200'
                                        }`}
                                    style={{ height: `${(hours / 8) * 100}%` }}
                                />
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-1">
                        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                            <span key={i} className="text-xs text-gray-400 w-full text-center">{d}</span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
