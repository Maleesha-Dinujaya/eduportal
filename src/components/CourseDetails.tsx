import { ArrowLeft, PlayCircle, Lock, FileText, Download, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function CourseDetails() {
    const { courses, selectedCourseId, setActiveView } = useApp();
    const course = courses.find((c) => c.id === selectedCourseId);

    if (!course) return <div>Course not found</div>;

    const lessons = Array.from({ length: course.totalLessons }, (_, i) => ({
        id: i + 1,
        title: `Lesson ${i + 1}: ${['Introduction', 'Core Concepts', 'Deep Dive', 'Case Study', 'Summary'][i % 5]}`,
        duration: '15:00',
        isCompleted: i < course.completedLessons,
        isLocked: i > course.completedLessons,
    }));

    return (
        <div className="flex-1 bg-gray-50 overflow-hidden flex flex-col">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center">
                    <button
                        onClick={() => setActiveView('courses')}
                        className="mr-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5 text-gray-600" />
                    </button>
                    <h2 className="text-xl font-bold text-gray-900">{course.title}</h2>
                </div>
                <div className="text-sm text-gray-600">
                    Instructor: <span className="font-semibold text-gray-900">{course.instructor}</span>
                </div>
            </div>

            <div className="flex-1 flex overflow-hidden">
                {/* Main Content (Video Player) */}
                <div className="flex-1 overflow-y-auto p-6">
                    <div className="bg-black rounded-xl aspect-video mb-6 relative group cursor-pointer overflow-hidden">
                        <img
                            src={course.image}
                            alt="Video Thumbnail"
                            className="w-full h-full object-cover opacity-60"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <PlayCircle className="w-16 h-16 text-white opacity-80 group-hover:opacity-100 transition-opacity" />
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                        <div className="border-b border-gray-100 pb-4 mb-4">
                            <h3 className="text-lg font-bold text-gray-900 mb-2">About this Lesson</h3>
                            <p className="text-gray-600">In this lesson, we will explore the fundamental principles underlying the subject matter. We will cover key definitions, historical context, and practical applications.</p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-900 mb-3">Resources</h4>
                            <div className="flex gap-4">
                                <button className="flex items-center px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-sm text-gray-700">
                                    <FileText className="w-4 h-4 mr-2 text-blue-600" />
                                    Lecture Slides
                                </button>
                                <button className="flex items-center px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-sm text-gray-700">
                                    <Download className="w-4 h-4 mr-2 text-blue-600" />
                                    Source Code
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar (Lesson List) */}
                <div className="w-80 bg-white border-l border-gray-200 overflow-y-auto">
                    <div className="p-4 border-b border-gray-100">
                        <h3 className="font-bold text-gray-900">Course Content</h3>
                        <p className="text-xs text-gray-500 mt-1">
                            {course.completedLessons} / {course.totalLessons} completed
                        </p>
                    </div>
                    <div>
                        {lessons.map((lesson) => (
                            <div
                                key={lesson.id}
                                className={`p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer flex items-center ${lesson.id === course.completedLessons + 1 ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''
                                    }`}
                            >
                                <div className="mr-3">
                                    {lesson.isCompleted ? (
                                        <CheckCircle className="w-5 h-5 text-green-500" />
                                    ) : lesson.isLocked ? (
                                        <Lock className="w-5 h-5 text-gray-300" />
                                    ) : (
                                        <div className="w-5 h-5 rounded-full border-2 border-blue-600" />
                                    )}
                                </div>
                                <div className="flex-1">
                                    <p className={`text-sm font-medium ${lesson.isCompleted || !lesson.isLocked ? 'text-gray-900' : 'text-gray-400'}`}>
                                        {lesson.title}
                                    </p>
                                    <p className="text-xs text-gray-400 mt-0.5">{lesson.duration}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
