import { Course, Contact, Message, AnalyticsMetrics, User } from '../types';

export const CURRENT_USER: User = {
    id: 'u1',
    name: 'Maleesha',
    email: 'maleesha@lms.edu',
    role: 'student',
};

export const MOCK_ANALYTICS: AnalyticsMetrics = {
    gpa: 3.7,
    attendance: 92,
    assignmentsCompleted: 45,
    totalAssignments: 50,
    weeklyStudyHours: [4, 5.5, 3, 6, 7, 2, 0], // Mon-Sun
};

export const COURSES_DATA: Course[] = [
    {
        id: 1,
        title: 'Software Engineering',
        instructor: 'Dr. Nihal Gunawardena',
        progress: 85,
        status: 'In Progress',
        totalLessons: 24,
        completedLessons: 20,
        image: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
        id: 2,
        title: 'Data Structures & Algorithms',
        instructor: 'Prof. Chandima Wickramasinghe',
        progress: 100,
        status: 'Completed',
        totalLessons: 20,
        completedLessons: 20,
        image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
        id: 3,
        title: 'Advanced Web Development',
        instructor: 'Dr. Kanchana Samaraweera',
        progress: 60,
        status: 'In Progress',
        totalLessons: 30,
        completedLessons: 18,
        image: 'https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
        id: 4,
        title: 'Data Science & Analytics',
        instructor: 'Dr. Tharindu Jayasundara',
        progress: 45,
        status: 'In Progress',
        totalLessons: 28,
        completedLessons: 13,
        image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
        id: 5,
        title: 'Database Management Systems',
        instructor: 'Prof. Savitri Jayasinghe',
        progress: 100,
        status: 'Completed',
        totalLessons: 22,
        completedLessons: 22,
        image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
        id: 6,
        title: 'Mobile Application Development',
        instructor: 'Dr. Chaminda Silva',
        progress: 30,
        status: 'In Progress',
        totalLessons: 26,
        completedLessons: 8,
        image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
];

export const CONTACTS_DATA: Contact[] = [
    { id: 1, name: 'Dr. Nihal Gunawardena', role: 'Senior Lecturer', online: true, unread: 2, avatarInitials: 'NG' },
    { id: 2, name: 'Sandali Perera', role: 'Student (Batch Representative)', online: true, unread: 0, avatarInitials: 'SP' },
    { id: 3, name: 'Prof. Chandima Wickramasinghe', role: 'Head of Department', online: false, unread: 0, avatarInitials: 'CW' },
    { id: 4, name: 'Dinesh Kumar', role: 'Student', online: true, unread: 1, avatarInitials: 'DK' },
    { id: 5, name: 'Dr. Anura Perera', role: 'Project Supervisor', online: false, unread: 0, avatarInitials: 'AP' },
];

export const INITIAL_MESSAGES: Message[] = [
    {
        id: 1,
        sender: 'Dr. Nihal Gunawardena',
        text: 'Hello Maleesha! I reviewed your final year project algorithm. Excellent progress on the optimization!',
        time: '10:30 AM',
        isSelf: false,
    },
    {
        id: 2,
        sender: 'You',
        text: 'Thank you very much, Sir! I followed the feedback you gave me during the last session.',
        time: '10:32 AM',
        isSelf: true,
    },
    {
        id: 3,
        sender: 'Dr. Nihal Gunawardena',
        text: 'It’s well implemented. Would you be able to present this during our next practical session on Monday?',
        time: '10:35 AM',
        isSelf: false,
    },
    {
        id: 4,
        sender: 'You',
        text: 'Yes, Sir, I would be happy to do that. I will prepare the slides by this weekend.',
        time: '10:38 AM',
        isSelf: true,
    },
    {
        id: 5,
        sender: 'Dr. Nihal Gunawardena',
        text: 'Great. I will share the presentation format via the LMS shortly. Keep up the good work.',
        time: '10:40 AM',
        isSelf: false,
    },
];
