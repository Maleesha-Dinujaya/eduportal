import { createContext, useContext, useState, ReactNode } from 'react';
import { User, Course, Message, Contact, AnalyticsMetrics } from '../types';
import { CURRENT_USER, COURSES_DATA, CONTACTS_DATA, INITIAL_MESSAGES, MOCK_ANALYTICS } from '../data/mock';

interface AppContextType {
    user: User | null;
    isAuthenticated: boolean;
    login: (email: string) => Promise<void>;
    logout: () => void;
    courses: Course[];
    activeView: string;
    setActiveView: (view: string) => void;
    // Chat
    messages: Message[];
    contacts: Contact[];
    sendMessage: (text: string) => void;
    // Analytics
    analytics: AnalyticsMetrics;
    // Course Details
    selectedCourseId: number | null;
    viewCourse: (id: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [activeView, setActiveView] = useState('dashboard');
    const [courses] = useState<Course[]>(COURSES_DATA);
    const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
    const [contacts] = useState<Contact[]>(CONTACTS_DATA);
    const [analytics] = useState<AnalyticsMetrics>(MOCK_ANALYTICS);
    const [selectedCourseId, setSelectedCourseId] = useState<number | null>(null);

    const login = async (email: string) => {
        // Mock login delay
        await new Promise(resolve => setTimeout(resolve, 800));
        if (email.includes('@')) {
            setUser(CURRENT_USER);
        } else {
            throw new Error('Invalid email format');
        }
    };

    const logout = () => {
        setUser(null);
        setActiveView('dashboard');
    };

    const sendMessage = (text: string) => {
        const newMessage: Message = {
            id: messages.length + 1,
            sender: 'You',
            text,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isSelf: true,
        };
        setMessages([...messages, newMessage]);
    };

    const viewCourse = (id: number) => {
        setSelectedCourseId(id);
        setActiveView('course-details');
    };

    return (
        <AppContext.Provider
            value={{
                user,
                isAuthenticated: !!user,
                login,
                logout,
                courses,
                activeView,
                setActiveView,
                messages,
                contacts,
                sendMessage,
                analytics,
                selectedCourseId,
                viewCourse,
            }}
        >
            {children}
        </AppContext.Provider>
    );
}

export const useApp = () => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
};
