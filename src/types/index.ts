export interface User {
    id: string;
    name: string;
    email: string;
    role: 'student' | 'instructor' | 'admin';
    avatar?: string;
}

export interface Course {
    id: number;
    title: string;
    instructor: string;
    progress: number;
    status: 'In Progress' | 'Completed' | 'Not Started';
    totalLessons: number;
    completedLessons: number;
    image: string;
}

export interface Message {
    id: number;
    sender: string; // Simplified for UI: keeping name directly or could reference User
    senderId?: string; // Optional link to User
    text: string;
    time: string;
    isSelf: boolean;
}

export interface Contact {
    id: number;
    name: string;
    role: string;
    online: boolean;
    unread: number;
    avatarInitials?: string;
}

export interface AnalyticsMetrics {
    gpa: number;
    attendance: number; // percentage
    assignmentsCompleted: number;
    totalAssignments: number;
    weeklyStudyHours: number[]; // e.g., last 7 days
}
