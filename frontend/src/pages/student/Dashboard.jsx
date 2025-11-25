import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Book, 
  FileText, 
  BarChart2, 
  Users, 
  Eye, 
  Calendar, 
  Bell, 
  Menu, 
  X, 
  Play, 
  CheckCircle,
  AlertTriangle,
  User,
  Clock,
  TrendingUp,
  Settings,
  Shield,
  CreditCard,
  Globe,
  Target,
  Award,
  LogOut,
  Folder,
  MessageSquare,
  Bot,
  AlertCircle,
  Calendar as CalendarIcon
} from 'lucide-react';
// Add recharts imports
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext.jsx';
import AITutor from './AITutor';
import { lessonsAPI, assignmentsAPI, behaviorAPI } from '../../services/api';

const StudentDashboard = () => {
    const { currentUser, logout } = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [user, setUser] = useState({
        id: 1,
        name: "Alex Student",
        grade: "Grade 10",
        profilePic: "AS"
    });

    useEffect(() => {
        // Mock notifications data
        setNotifications([
            { id: 1, message: "New assignment posted in Physics 101", time: "2 hours ago", type: "assignment" },
            { id: 2, message: "Quiz results are now available", time: "1 day ago", type: "grade" },
            { id: 3, message: "Focus session reminder", time: "30 mins ago", type: "focus" }
        ]);
        
        // Update user info with current user data
        if (currentUser) {
            setUser({
                id: currentUser.id,
                name: currentUser.username,
                grade: "Grade 10",
                profilePic: currentUser.username.charAt(0).toUpperCase()
            });
        }
    }, [currentUser]);

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Mobile menu button */}
            <button
                className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-white shadow-lg"
                onClick={() => setSidebarOpen(!sidebarOpen)}
            >
                {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Sidebar */}
            <aside className={`w-64 bg-white border-r border-gray-200 text-gray-800 p-6 fixed h-full z-40 transform transition-transform duration-300 ease-in-out md:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="text-2xl font-bold mb-10 text-indigo-700 flex items-center">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white mr-2">SB</div>
                    StudyBolt
                </div>
                <nav className="flex flex-col gap-1">
                    <NavLink icon={<Book size={20} />} label="Dashboard" to="/student" />
                    <NavLink icon={<Play size={20} />} label="Lessons" to="/student/lessons" />
                    <NavLink icon={<FileText size={20} />} label="Assignments" to="/student/assignments" />
                    <NavLink icon={<Folder size={20} />} label="Resources" to="/student/resources" />
                    <NavLink icon={<BarChart2 size={20} />} label="Progress" to="/student/progress" />
                    <NavLink icon={<CalendarIcon size={20} />} label="Schedule" to="/student/schedule" />
                    <NavLink icon={<Award size={20} />} label="Grades" to="/student/grades" />
                    <NavLink icon={<MessageSquare size={20} />} label="Messages" to="/student/messages" />
                    <NavLink icon={<Bot size={20} />} label="AI Tutor" to="/student/ai-tutor" />
                    <NavLink icon={<Target size={20} />} label="Focus Mode" to="/student/focus" />
                    <NavLink icon={<AlertCircle size={20} />} label="Safety" to="/student/safety" />
                    <NavLink icon={<Settings size={20} />} label="Settings" to="/student/settings" />
                    <NavLink icon={<LogOut size={20} />} label="Logout" to="#" onClick={(e) => {
                        e.preventDefault();
                        logout();
                    }} />
                </nav>
            </aside>

            {/* Main Content */}
            <main className="md:ml-64 flex-1 p-8 transition-all duration-300">
                <header className="flex justify-between items-center mb-8 pb-4 border-b border-gray-200">
                    <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <Bell size={24} className="text-gray-600 cursor-pointer hover:text-indigo-700 transition-colors" />
                            {notifications.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                                    {notifications.length}
                                </span>
                            )}
                        </div>
                        <div className="text-right hidden md:block">
                            <div className="font-semibold text-gray-900">{user.name}</div>
                            <div className="text-sm text-gray-500">{user.grade}</div>
                        </div>
                        <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-semibold shadow-sm">
                            {user.profilePic}
                        </div>
                    </div>
                </header>

                <Routes>
                    <Route path="/" element={<DashboardHome />} />
                    <Route path="/ai-tutor" element={<AITutor />} />
                    <Route path="/lessons" element={<LessonsPage />} />
                    <Route path="/assignments" element={<AssignmentsPage />} />
                    <Route path="/progress" element={<ProgressPage />} />
                    <Route path="/focus" element={<FocusModePage />} />
                    <Route path="/safety" element={<SafetyPage />} />
                    <Route path="/schedule" element={<SchedulePage />} />
                    <Route path="/grades" element={<GradesPage />} />
                    <Route path="/resources" element={<ResourcesPage />} />
                    <Route path="/messages" element={<MessagesPage />} />
                </Routes>
            </main>
        </div>
    );
};

const NavLink = ({ icon, label, to, onClick }) => (
    <Link
        to={to}
        onClick={onClick}
        className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 transition-all duration-200 font-medium"
    >
        <div className="flex items-center justify-center w-6 h-6">
            {icon}
        </div>
        <span>{label}</span>
    </Link>
);

const DashboardHome = () => {
    const stats = [
        {
            title: "Current Lesson",
            value: "Physics 101",
            subtitle: "Chapter 3: Motion",
            icon: <Play size={20} className="text-indigo-600" />,
            color: "indigo",
            bgClass: "bg-indigo-50"
        },
        {
            title: "Assignments Due",
            value: "2 Pending",
            subtitle: "Math Quiz, History Essay",
            icon: <FileText size={20} className="text-orange-600" />,
            color: "orange",
            bgClass: "bg-orange-50"
        },
        {
            title: "Focus Score",
            value: "92%",
            subtitle: "Great job this week!",
            icon: <Target size={20} className="text-green-600" />,
            color: "green",
            bgClass: "bg-green-50"
        },
        {
            title: "Safety Status",
            value: "Excellent",
            subtitle: "No incidents",
            icon: <Eye size={20} className="text-green-600" />,
            color: "green",
            bgClass: "bg-green-50"
        }
    ];

    // Sample data for charts
    const progressData = [
        { name: 'Mon', progress: 65 },
        { name: 'Tue', progress: 70 },
        { name: 'Wed', progress: 75 },
        { name: 'Thu', progress: 80 },
        { name: 'Fri', progress: 85 },
        { name: 'Sat', progress: 82 },
        { name: 'Sun', progress: 92 },
    ];

    const subjectData = [
        { name: 'Mathematics', value: 92 },
        { name: 'Physics', value: 78 },
        { name: 'History', value: 88 },
        { name: 'Literature', value: 95 },
    ];

    const COLORS = ['#4f46e5', '#f59e0b', '#10b981', '#8b5cf6'];

    const recentActivity = [
        { id: 1, title: "Completed Physics Lesson", subject: "Physics", time: "2 hours ago", type: "lesson" },
        { id: 2, title: "Submitted Math Quiz", subject: "Mathematics", time: "1 day ago", type: "assignment" },
        { id: 3, title: "Started History Essay", subject: "History", time: "2 days ago", type: "assignment" },
        { id: 4, title: "Achieved Focus Goal", subject: "Focus", time: "3 days ago", type: "focus" }
    ];

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="text-center mb-12">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Welcome Back, Alex!</h1>
                <p className="text-gray-600 max-w-2xl mx-auto">Continue your learning journey with today's lessons and track your progress.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {stats.map((stat, index) => (
                    <div
                        key={stat.title}
                        className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 animate-fade-in-up"
                        style={{ animationDelay: `${index * 100}ms` }}
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-xl ${stat.bgClass}`}>
                                {stat.icon}
                            </div>
                        </div>
                        <h3 className="font-medium text-gray-600 mb-1">{stat.title}</h3>
                        <div className={`text-2xl font-bold text-${stat.color}-600 mb-1`}>{stat.value}</div>
                        <div className="text-sm text-gray-500">{stat.subtitle}</div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 lg:col-span-2">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-gray-800">Weekly Progress</h2>
                        <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium hover:underline" onClick={() => window.location.hash = '#/student/progress'}>View Report</button>
                    </div>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart
                                data={progressData}
                                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Area type="monotone" dataKey="progress" name="Learning Progress %" stroke="#4f46e5" fill="#c7d2fe" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                    <h2 className="text-xl font-bold text-gray-800 mb-6">Subject Performance</h2>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={subjectData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="value"
                                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                >
                                    {subjectData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-gray-800">Learning Progress</h2>
                            <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium hover:underline" onClick={() => window.location.hash = '#/student/progress'}>View Report</button>
                        </div>
                        <div className="h-80 flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl">
                            <div className="text-center">
                                <BarChart2 size={64} className="mx-auto mb-4 text-indigo-300" />
                                <h3 className="text-xl font-semibold text-gray-700 mb-2">Progress Visualization</h3>
                                <p className="text-gray-500 max-w-md">Your learning progress chart will appear here to help you track your academic journey.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-8">
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                        <h2 className="text-xl font-bold text-gray-800 mb-6">Recent Activity</h2>
                        <div className="space-y-5">
                            {recentActivity.map((activity) => (
                                <div key={activity.id} className="flex items-start pb-5 border-b border-gray-100 last:border-0 last:pb-0">
                                    <div className="mt-1 p-3 bg-indigo-100 rounded-xl mr-4">
                                        {activity.type === 'lesson' && <Play size={20} className="text-indigo-600" />}
                                        {activity.type === 'assignment' && <FileText size={20} className="text-indigo-600" />}
                                        {activity.type === 'focus' && <Target size={20} className="text-indigo-600" />}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-gray-800">{activity.title}</h3>
                                        <p className="text-sm text-gray-500">{activity.subject} • {activity.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                        <h2 className="text-xl font-bold text-gray-800 mb-6">Quick Access</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <button className="flex flex-col items-center justify-center p-5 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl hover:from-indigo-100 hover:to-purple-100 transition-all duration-300 group" onClick={() => window.location.hash = '#/student/lessons'}>
                                <Book className="text-indigo-600 mb-3 group-hover:scale-110 transition-transform" size={24} />
                                <span className="text-sm font-semibold text-gray-700">Lessons</span>
                            </button>
                            <button className="flex flex-col items-center justify-center p-5 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl hover:from-indigo-100 hover:to-purple-100 transition-all duration-300 group" onClick={() => window.location.hash = '#/student/assignments'}>
                                <FileText className="text-indigo-600 mb-3 group-hover:scale-110 transition-transform" size={24} />
                                <span className="text-sm font-semibold text-gray-700">Assignments</span>
                            </button>
                            <button className="flex flex-col items-center justify-center p-5 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl hover:from-indigo-100 hover:to-purple-100 transition-all duration-300 group" onClick={() => window.location.hash = '#/student/focus'}>
                                <Target className="text-indigo-600 mb-3 group-hover:scale-110 transition-transform" size={24} />
                                <span className="text-sm font-semibold text-gray-700">Focus Mode</span>
                            </button>
                            <button className="flex flex-col items-center justify-center p-5 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl hover:from-indigo-100 hover:to-purple-100 transition-all duration-300 group" onClick={() => window.location.hash = '#/student/progress'}>
                                <BarChart2 className="text-indigo-600 mb-3 group-hover:scale-110 transition-transform" size={24} />
                                <span className="text-sm font-semibold text-gray-700">Progress</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const LessonsPage = () => {
    const [lessons, setLessons] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLessons = async () => {
            try {
                // In a real app, you would fetch lessons based on user's grade/subject
                const mockLessons = [
                    { id: 1, title: "Introduction to Physics", subject: "Physics", grade_level: "10", duration_minutes: 45, thumbnail_url: "", progress_percentage: 75 },
                    { id: 2, title: "Algebra Fundamentals", subject: "Mathematics", grade_level: "10", duration_minutes: 30, thumbnail_url: "", progress_percentage: 30 },
                    { id: 3, title: "World History: Ancient Civilizations", subject: "History", grade_level: "10", duration_minutes: 60, thumbnail_url: "", progress_percentage: 100 }
                ];
                setLessons(mockLessons);
            } catch (error) {
                console.error("Error fetching lessons:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchLessons();
    }, []);

    return (
        <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">My Lessons</h2>
                <button className="btn btn-primary" onClick={() => alert('Create new lesson functionality would go here')}>New Lesson</button>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {lessons.map((lesson) => (
                        <LessonCard key={lesson.id} lesson={lesson} />
                    ))}
                </div>
            )}
        </div>
    );
};

const LessonCard = ({ lesson }) => (
    <div className="card hover:shadow-xl transition-all duration-300">
        <div className="bg-slate-200 border-2 border-dashed rounded-xl w-full h-40 flex items-center justify-center text-slate-400 mb-4">
            Lesson Thumbnail
        </div>
        <h3 className="font-bold text-lg mb-2">{lesson.title}</h3>
        <div className="flex justify-between text-sm text-muted mb-4">
            <span>{lesson.subject}</span>
            <span>{lesson.duration_minutes} min</span>
        </div>
        <div className="mb-4">
            <div className="flex justify-between text-sm mb-1">
                <span>Progress</span>
                <span>{lesson.progress_percentage}%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
                <div
                    className="bg-primary h-2 rounded-full"
                    style={{ width: `${lesson.progress_percentage}%` }}
                ></div>
            </div>
        </div>
        <button className="btn btn-primary w-full" onClick={() => alert('Continue learning functionality would go here')}>Continue Learning</button>
    </div>
);

const AssignmentsPage = () => {
    const [assignments, setAssignments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAssignments = async () => {
            try {
                // In a real app, you would fetch assignments from the API
                const mockAssignments = [
                    { id: 1, title: "Physics Problem Set", subject: "Physics", due_date: "2025-12-01", status: "pending", max_points: 100 },
                    { id: 2, title: "History Essay", subject: "History", due_date: "2025-12-05", status: "submitted", max_points: 50 },
                    { id: 3, title: "Math Quiz", subject: "Mathematics", due_date: "2025-11-30", status: "graded", grade: 85, max_points: 100 }
                ];
                setAssignments(mockAssignments);
            } catch (error) {
                console.error("Error fetching assignments:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchAssignments();
    }, []);

    return (
        <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">My Assignments</h2>
                <button className="btn btn-primary" onClick={() => alert('Create new assignment functionality would go here')}>New Assignment</button>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                </div>
            ) : (
                <div className="space-y-4">
                    {assignments.map((assignment) => (
                        <AssignmentCard key={assignment.id} assignment={assignment} />
                    ))}
                </div>
            )}
        </div>
    );
};

const AssignmentCard = ({ assignment }) => {
    const getStatusColor = (status) => {
        switch (status) {
            case 'pending': return 'bg-warning';
            case 'submitted': return 'bg-info';
            case 'graded': return 'bg-success';
            default: return 'bg-muted';
        }
    };

    const getStatusText = (status) => {
        switch (status) {
            case 'pending': return 'Pending';
            case 'submitted': return 'Submitted';
            case 'graded': return `Graded: ${assignment.grade}/${assignment.max_points}`;
            default: return status;
        }
    };

    return (
        <div className="card flex items-center p-4 hover:shadow-md transition-all duration-300">
            <div className="flex-1">
                <h3 className="font-bold text-lg">{assignment.title}</h3>
                <div className="flex items-center gap-4 text-sm text-muted mt-1">
                    <span>{assignment.subject}</span>
                    <div className="flex items-center gap-1">
                        <Calendar size={16} />
                        <span>Due: {assignment.due_date}</span>
                    </div>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <span className={`px-3 py-1 rounded-full text-sm text-white ${getStatusColor(assignment.status)}`}>
                    {getStatusText(assignment.status)}
                </span>
                <button className="btn btn-outline" onClick={() => alert('View assignment details')}>View</button>
            </div>
        </div>
    );
};

const ProgressPage = () => {
    const [progressData, setProgressData] = useState({
        overall: 85,
        subjects: [
            { name: "Mathematics", progress: 92, color: "primary" },
            { name: "Physics", progress: 78, color: "secondary" },
            { name: "History", progress: 88, color: "success" },
            { name: "Literature", progress: 95, color: "warning" }
        ]
    });

    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold mb-6">My Progress</h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <div className="card">
                        <h3 className="font-bold text-lg mb-4">Overall Progress</h3>
                        <div className="flex items-center justify-center mb-6">
                            <div className="relative w-48 h-48">
                                <svg className="w-full h-full" viewBox="0 0 100 100">
                                    <circle
                                        className="text-slate-200 stroke-current"
                                        strokeWidth="10"
                                        cx="50"
                                        cy="50"
                                        r="40"
                                        fill="transparent"
                                    ></circle>
                                    <circle
                                        className="text-primary stroke-current"
                                        strokeWidth="10"
                                        strokeLinecap="round"
                                        cx="50"
                                        cy="50"
                                        r="40"
                                        fill="transparent"
                                        strokeDasharray="251.2"
                                        strokeDashoffset={251.2 - (251.2 * progressData.overall) / 100}
                                        transform="rotate(-90 50 50)"
                                    ></circle>
                                    <text
                                        x="50"
                                        y="50"
                                        fontFamily="sans-serif"
                                        fontSize="20"
                                        textAnchor="middle"
                                        alignmentBaseline="middle"
                                        fill="#4f46e5"
                                    >
                                        {progressData.overall}%
                                    </text>
                                </svg>
                            </div>
                        </div>
                        <div className="text-center">
                            <p className="text-muted">Keep up the great work!</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <h3 className="font-bold text-lg mb-4">By Subject</h3>
                    <div className="space-y-4">
                        {progressData.subjects.map((subject, index) => (
                            <div key={index}>
                                <div className="flex justify-between mb-1">
                                    <span className="font-medium">{subject.name}</span>
                                    <span className="text-muted">{subject.progress}%</span>
                                </div>
                                <div className="w-full bg-slate-200 rounded-full h-2">
                                    <div
                                        className={`bg-${subject.color} h-2 rounded-full`}
                                        style={{ width: `${subject.progress}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="card mt-6">
                <h3 className="font-bold text-lg mb-4">Recent Activity</h3>
                <div className="space-y-4">
                    {[1, 2, 3].map((item) => (
                        <div key={item} className="flex items-center p-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                            <div className="bg-primary/10 p-2 rounded-lg mr-4">
                                <Book className="text-primary" size={20} />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-medium">Completed Physics Lesson</h4>
                                <p className="text-sm text-muted">Chapter 3: Motion - 45 minutes ago</p>
                            </div>
                            <div className="text-success font-bold">+25 XP</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const FocusModePage = () => {
    const [isFocusMode, setIsFocusMode] = useState(false);
    const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds

    useEffect(() => {
        let timer;
        if (isFocusMode && timeLeft > 0) {
            timer = setTimeout(() => {
                setTimeLeft(timeLeft - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsFocusMode(false);
        }
        return () => clearTimeout(timer);
    }, [isFocusMode, timeLeft]);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold mb-6">Focus Mode</h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <div className={`card ${isFocusMode ? 'bg-primary/5 border-primary' : ''}`}>
                        <h3 className="font-bold text-lg mb-4">Pomodoro Timer</h3>
                        <div className="flex flex-col items-center justify-center py-8">
                            <div className={`text-6xl font-bold mb-6 ${isFocusMode ? 'text-primary' : 'text-slate-600'}`}>
                                {formatTime(timeLeft)}
                            </div>
                            {!isFocusMode ? (
                                <button
                                    className="btn btn-primary px-8 py-3 text-lg"
                                    onClick={() => setIsFocusMode(true)}
                                >
                                    Start Focus Session
                                </button>
                            ) : (
                                <div className="flex gap-4">
                                    <button
                                        className="btn btn-outline"
                                        onClick={() => setIsFocusMode(false)}
                                    >
                                        Pause
                                    </button>
                                    <button
                                        className="btn btn-error"
                                        onClick={() => {
                                            setIsFocusMode(false);
                                            setTimeLeft(25 * 60);
                                        }}
                                    >
                                        Reset
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="card mt-6">
                        <h3 className="font-bold text-lg mb-4">Focus Statistics</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="text-center p-4 bg-primary/5 rounded-lg">
                                <div className="text-3xl font-bold text-primary">12</div>
                                <div className="text-muted">Sessions Today</div>
                            </div>
                            <div className="text-center p-4 bg-success/5 rounded-lg">
                                <div className="text-3xl font-bold text-success">87%</div>
                                <div className="text-muted">Average Focus</div>
                            </div>
                            <div className="text-center p-4 bg-warning/5 rounded-lg">
                                <div className="text-3xl font-bold text-warning">3h 24m</div>
                                <div className="text-muted">Total Time</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <h3 className="font-bold text-lg mb-4">Focus Tips</h3>
                    <ul className="space-y-3">
                        <li className="flex items-start">
                            <div className="bg-primary/10 p-1 rounded-full mr-3 mt-1">
                                <div className="w-2 h-2 bg-primary rounded-full"></div>
                            </div>
                            <span>Eliminate distractions during focus sessions</span>
                        </li>
                        <li className="flex items-start">
                            <div className="bg-primary/10 p-1 rounded-full mr-3 mt-1">
                                <div className="w-2 h-2 bg-primary rounded-full"></div>
                            </div>
                            <span>Take short breaks between sessions</span>
                        </li>
                        <li className="flex items-start">
                            <div className="bg-primary/10 p-1 rounded-full mr-3 mt-1">
                                <div className="w-2 h-2 bg-primary rounded-full"></div>
                            </div>
                            <span>Set specific goals for each session</span>
                        </li>
                        <li className="flex items-start">
                            <div className="bg-primary/10 p-1 rounded-full mr-3 mt-1">
                                <div className="w-2 h-2 bg-primary rounded-full"></div>
                            </div>
                            <span>Track your progress over time</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

const SafetyPage = () => {
    const [safetyData, setSafetyData] = useState({
        status: "Excellent",
        lastChecked: "2 hours ago",
        incidents: 0,
        focusScore: 92
    });

    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold mb-6">Safety & Monitoring</h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="card">
                    <h3 className="font-bold text-lg mb-4">Safety Status</h3>
                    <div className="text-center py-6">
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-success/10 mb-4">
                            <Eye className="text-success" size={40} />
                        </div>
                        <div className="text-2xl font-bold text-success mb-2">{safetyData.status}</div>
                        <p className="text-muted">Last checked: {safetyData.lastChecked}</p>
                    </div>
                </div>

                <div className="card">
                    <h3 className="font-bold text-lg mb-4">Incident Report</h3>
                    <div className="text-center py-6">
                        <div className="text-3xl font-bold text-primary mb-2">{safetyData.incidents}</div>
                        <p className="text-muted">Incidents this week</p>
                        <div className="mt-4">
                            <button className="btn btn-outline w-full">View Details</button>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <h3 className="font-bold text-lg mb-4">Focus Analytics</h3>
                    <div className="text-center py-6">
                        <div className="text-3xl font-bold text-secondary mb-2">{safetyData.focusScore}%</div>
                        <p className="text-muted">Current focus score</p>
                        <div className="mt-4 w-full bg-slate-200 rounded-full h-2">
                            <div
                                className="bg-secondary h-2 rounded-full"
                                style={{ width: `${safetyData.focusScore}%` }}
                            ></div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card mt-6">
                <h3 className="font-bold text-lg mb-4">Safety Features</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start p-4 border border-slate-200 rounded-lg">
                        <div className="bg-primary/10 p-2 rounded-lg mr-4">
                            <AlertCircle className="text-primary" size={24} />
                        </div>
                        <div>
                            <h4 className="font-bold mb-1">Screen Monitoring</h4>
                            <p className="text-sm text-muted">Detects unauthorized screen recording</p>
                        </div>
                    </div>
                    <div className="flex items-start p-4 border border-slate-200 rounded-lg">
                        <div className="bg-primary/10 p-2 rounded-lg mr-4">
                            <AlertCircle className="text-primary" size={24} />
                        </div>
                        <div>
                            <h4 className="font-bold mb-1">Phone Detection</h4>
                            <p className="text-sm text-muted">Alerts when phone usage is detected</p>
                        </div>
                    </div>
                    <div className="flex items-start p-4 border border-slate-200 rounded-lg">
                        <div className="bg-primary/10 p-2 rounded-lg mr-4">
                            <AlertCircle className="text-primary" size={24} />
                        </div>
                        <div>
                            <h4 className="font-bold mb-1">Focus Tracking</h4>
                            <p className="text-sm text-muted">Monitors attention during learning</p>
                        </div>
                    </div>
                    <div className="flex items-start p-4 border border-slate-200 rounded-lg">
                        <div className="bg-primary/10 p-2 rounded-lg mr-4">
                            <AlertCircle className="text-primary" size={24} />
                        </div>
                        <div>
                            <h4 className="font-bold mb-1">Parent Alerts</h4>
                            <p className="text-sm text-muted">Notifies parents of safety concerns</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const SchedulePage = () => {
    const [events] = useState([
        { id: 1, title: "Mathematics 101", time: "Monday, 10:00 AM - 11:30 AM", location: "Room 205" },
        { id: 2, title: "Physics Lab", time: "Tuesday, 2:00 PM - 4:00 PM", location: "Science Building" },
        { id: 3, title: "History Lecture", time: "Wednesday, 9:00 AM - 10:30 AM", location: "Main Hall" },
        { id: 4, title: "English Literature", time: "Thursday, 1:00 PM - 2:30 PM", location: "Library" }
    ]);

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-800">Weekly Schedule</h2>
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 text-sm font-medium" onClick={() => alert('Add event functionality would go here')}>
                    Add Event
                </button>
            </div>
            <div className="space-y-4">
                {events.map((event) => (
                    <div key={event.id} className="flex items-center p-4 border border-gray-200 rounded-lg hover:shadow-sm transition-all duration-200">
                        <div className="bg-indigo-100 p-3 rounded-lg mr-4">
                            <Clock className="text-indigo-600" size={24} />
                        </div>
                        <div className="flex-1">
                            <h3 className="font-medium text-gray-800">{event.title}</h3>
                            <p className="text-sm text-gray-600">{event.time}</p>
                            <p className="text-xs text-gray-500 mt-1">{event.location}</p>
                        </div>
                        <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium" onClick={() => alert('View event details')}>
                            Details
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

const GradesPage = () => {
    const [grades] = useState([
        { id: 1, subject: "Physics", assignment: "Motion Test", grade: "A+", score: 95, date: "Nov 15, 2025" },
        { id: 2, subject: "Mathematics", assignment: "Algebra Quiz", grade: "B+", score: 87, date: "Nov 10, 2025" },
        { id: 3, subject: "History", assignment: "WWII Essay", grade: "A", score: 92, date: "Nov 5, 2025" },
        { id: 4, subject: "Chemistry", assignment: "Lab Report", grade: "A-", score: 90, date: "Oct 28, 2025" }
    ]);

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Academic Performance</h2>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-gray-200">
                            <th className="text-left py-3 text-gray-600 font-medium">Subject</th>
                            <th className="text-left py-3 text-gray-600 font-medium">Assignment</th>
                            <th className="text-left py-3 text-gray-600 font-medium">Grade</th>
                            <th className="text-left py-3 text-gray-600 font-medium">Score</th>
                            <th className="text-left py-3 text-gray-600 font-medium">Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {grades.map((grade) => (
                            <tr key={grade.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                <td className="py-4 text-gray-800">{grade.subject}</td>
                                <td className="py-4 text-gray-600">{grade.assignment}</td>
                                <td className="py-4 font-semibold text-green-600">{grade.grade}</td>
                                <td className="py-4 text-gray-800">{grade.score}%</td>
                                <td className="py-4 text-gray-500">{grade.date}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const ResourcesPage = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Learning Resources</h2>
            <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 text-sm font-medium" onClick={() => alert('Upload resource functionality would go here')}>
                Upload Resource
            </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
                <div key={item} className="border border-gray-200 rounded-lg p-5 hover:shadow-sm transition-shadow duration-200">
                    <div className="flex items-center mb-4">
                        <div className="p-3 bg-indigo-100 rounded-lg mr-4">
                            <Folder className="text-indigo-600" size={24} />
                        </div>
                        <div>
                            <h3 className="font-medium text-gray-800">Resource Title {item}</h3>
                            <p className="text-sm text-gray-500">PDF Document</p>
                        </div>
                    </div>
                    <p className="text-gray-600 text-sm mb-4">Description of the learning resource goes here...</p>
                    <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-500">2.4 MB</span>
                        <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium" onClick={() => alert('Download resource')}>
                            Download
                        </button>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const MessagesPage = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Messages</h2>
        <div className="flex flex-col md:flex-row gap-6">
            <div className="md:w-1/3 border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-medium text-gray-800">Conversations</h3>
                    <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium" onClick={() => alert('Compose new message')}>
                        New Message
                    </button>
                </div>
                <div className="space-y-3">
                    {[1, 2, 3].map((item) => (
                        <div key={item} className="flex items-center p-3 rounded-lg hover:bg-gray-50 cursor-pointer border border-gray-100">
                            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-800 font-medium mr-3">
                                T{item}
                            </div>
                            <div className="flex-1">
                                <h4 className="font-medium text-gray-800">Teacher {item}</h4>
                                <p className="text-sm text-gray-500 truncate">Last message preview...</p>
                            </div>
                            <span className="text-xs text-gray-400">2h</span>
                        </div>
                    ))}
                </div>
            </div>
            <div className="md:w-2/3 border border-gray-200 rounded-lg p-4 flex flex-col">
                <div className="border-b border-gray-200 pb-4 mb-4">
                    <h3 className="font-medium text-gray-800">Teacher 1</h3>
                </div>
                <div className="flex-1 bg-gray-50 rounded-lg p-4 mb-4 min-h-[300px]">
                    <div className="space-y-3">
                        <div className="flex justify-start">
                            <div className="bg-white rounded-lg p-3 max-w-xs shadow-sm">
                                <p className="text-gray-800">Hello! How can I help you with your studies today?</p>
                                <p className="text-xs text-gray-500 mt-1">10:30 AM</p>
                            </div>
                        </div>
                        <div className="flex justify-end">
                            <div className="bg-indigo-600 text-white rounded-lg p-3 max-w-xs">
                                <p>I had a question about the physics assignment.</p>
                                <p className="text-xs text-indigo-200 mt-1">10:32 AM</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex gap-2">
                    <input 
                        type="text" 
                        placeholder="Type your message..." 
                        className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                    <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 font-medium" onClick={() => alert('Send message')}>
                        Send
                    </button>
                </div>
            </div>
        </div>
    </div>
);

export default StudentDashboard;