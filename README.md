# Student LMS Portal

A comprehensive, modern Learning Management System (LMS) frontend built with **React**, **TypeScript**, and **Tailwind CSS**. This application provides an interactive dashboard for students to manage their courses, track performance, and communicate with instructors.

## 🚀 Features

### 📚 Course Management
-   **Course Library**: View all enrolled courses with progress bars and status indicators.
-   **Smart Filtering**: Filter courses by 'All', 'In Progress', or 'Completed'.
-   **Detailed Course View**: Click on any course to access a dedicated learning environment with:
    -   Video player interface (mock)
    -   Lesson progression list with status icons (Locked, Completed, Current)
    -   Downloadable resources (Slides, Source Code)

### 📊 Analytics & Performance
-   **Dashboard Overview**: Quick stats for GPA, global progress, and completed courses.
-   **Performance Insights**: Visual widgets displaying:
    -   Current GPA trend
    -   Attendance tracking
    -   Assignment completion rates

### 💬 Communication Hub
-   **Integrated Chat**: Real-time messaging simulation with instructors and peers.
-   **Direct Instructor Access**: "Message Instructor" buttons on course cards link directly to the relevant chat thread.
-   **Read Receipts**: Visual feedback (double ticks) for sent messages.

### 🔐 Architecture & State
-   **Global State Management**: Powered by React Context API (`AppContext`) for a seamless experience across views.
-   **Mock Backend**: Robust mock data structure simulating a real database for users, courses, and messages.
-   **Secure Routing**: Protected routes that require authentication (simulated login).

## 🛠️ Technology Stack

-   **Frontend Framework**: [React 18](https://react.dev/)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Build Tool**: [Vite](https://vitejs.dev/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **Icons**: [Lucide React](https://lucide.dev/)

## 📦 Installation & Setup

1.  **Clone the repository**
    ```bash
    git clone <repository-url>
    cd project-bolt-sb1-ztxucnar
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Start the development server**
    ```bash
    npm run dev
    ```
    The application will launch at `http://localhost:5173`.

4.  **Build for production**
    ```bash
    npm run build
    ```

## 📂 Project Structure

```
src/
├── components/         # Reusable UI components
│   ├── CourseDetails.tsx   # Detailed lesson view
│   ├── Courses.tsx     # Course list with filters
│   ├── Dashboard.tsx   # Main student overview
│   ├── Chat.tsx        # Messaging interface
│   └── ...
├── context/
│   └── AppContext.tsx  # Global state (User, Courses, Chat)
├── data/
│   └── mock.ts         # Mock data for simulation
├── types/
│   └── index.ts        # TypeScript interfaces
└── App.tsx             # Main routing logic
```

## 🎨 Design System

The project uses a clean, modern aesthetic with:
-   **Color Palette**: Professional blues (`blue-600`) and grays, with semantic colors for status (Green for completion, Yellow for in-progress).
-   **Typography**: Clean sans-serif font stack (Inter/System UI).
-   **Responsiveness**: Fully responsive grid layouts adapt to mobile and desktop screens.

## 📄 License

This project is created for educational purposes.
