import { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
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
    MessageSquare,
    Presentation
} from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

const TeacherDashboard = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [user, setUser] = useState({
        name: "Sarah Teacher",
        department: "Science Dept",
        profilePic: "ST"
    });

    useEffect(() => {
        // Mock notifications data
        setNotifications([
            { id: 1, message: "New assignment submission in Physics", time: "1 hour ago", type: "submission" },
            { id: 2, message: "Parent meeting scheduled", time: "3 hours ago", type: "meeting" },
            { id: 3, message: "Student focus score dropped", time: "5 hours ago", type: "focus" }
        ]);
    }, []);

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Mobile menu button */}
            <button
                className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-white shadow-lg"
                onClick={() => setSidebarOpen(!sidebarOpen)}
            >
                {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <aside className={`w-64 bg-white border-r border-gray-200 text-gray-800 p-6 fixed h-full z-40 transform transition-transform duration-300 ease-in-out md:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="text-2xl font-bold mb-10 text-indigo-700">StudyBolt</div>
                <nav className="flex flex-col gap-2">
                    <NavLink icon={<Users size={20} />} label="Dashboard" to="/teacher" />
                    <NavLink icon={<Book size={20} />} label="Lessons" to="/teacher/lessons" />
                    <NavLink icon={<FileText size={20} />} label="Assignments" to="/teacher/assignments" />
                    <NavLink icon={<Presentation size={20} />} label="Classroom" to="/teacher/classroom" />
                    <NavLink icon={<BarChart2 size={20} />} label="Analytics" to="/teacher/analytics" />
                    <NavLink icon={<Eye size={20} />} label="Monitoring" to="/teacher/monitoring" />
                    <NavLink icon={<Calendar size={20} />} label="Schedule" to="/teacher/schedule" />
                    <NavLink icon={<MessageSquare size={20} />} label="Messages" to="/teacher/messages" />
                    <NavLink icon={<Settings size={20} />} label="Settings" to="/teacher/settings" />
                </nav>
            </aside>

            <main className="md:ml-64 flex-1 p-8 transition-all duration-300">
                <header className="flex justify-between items-center mb-8 pb-4 border-b border-gray-200">
                    <h1 className="text-2xl font-semibold text-gray-800">Teacher Dashboard</h1>
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <Bell size={24} className="text-gray-600 cursor-pointer hover:text-indigo-700 transition-colors" />
                            {notifications.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                    {notifications.length}
                                </span>
                            )}
                        </div>
                        <div className="text-right hidden md:block">
                            <div className="font-medium text-gray-800">{user.name}</div>
                            <div className="text-sm text-gray-500">{user.department}</div>
                        </div>
                        <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-medium">
                            {user.profilePic}
                        </div>
                    </div>
                </header>

                <Routes>
                    <Route path="/" element={<DashboardHome />} />
                    <Route path="/lessons" element={<LessonsPage />} />
                    <Route path="/assignments" element={<AssignmentsPage />} />
                    <Route path="/analytics" element={<AnalyticsPage />} />
                    <Route path="/monitoring" element={<MonitoringPage />} />
                    <Route path="/schedule" element={<SchedulePage />} />
                    <Route path="/classroom" element={<ClassroomPage />} />
                    <Route path="/messages" element={<MessagesPage />} />
                </Routes>
            </main>
        </div>
    );
};

const NavLink = ({ icon, label, to }) => (
    <Link
        to={to}
        className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 transition-colors duration-200"
    >
        {icon}
        <span className="font-medium">{label}</span>
    </Link>
);

const DashboardHome = () => {
    const [stats] = useState([
        { title: "Active Classes", value: "4", subtitle: "120 Students Total", color: "indigo", icon: <Users size={20} /> },
        { title: "Pending Grading", value: "15", subtitle: "Lab Reports", color: "orange", icon: <FileText size={20} /> },
        { title: "Avg. Student Progress", value: "84%", subtitle: "+5% from last month", color: "green", icon: <BarChart2 size={20} /> },
        { title: "Safety Alerts", value: "2", subtitle: "Requires attention", color: "blue", icon: <Eye size={20} /> }
    ]);

    // Sample data for charts
    const performanceData = [
        { name: 'Mon', progress: 75, assignments: 4 },
        { name: 'Tue', progress: 82, assignments: 6 },
        { name: 'Wed', progress: 78, assignments: 3 },
        { name: 'Thu', progress: 85, assignments: 5 },
        { name: 'Fri', progress: 80, assignments: 4 },
        { name: 'Sat', progress: 70, assignments: 2 },
        { name: 'Sun', progress: 77, assignments: 3 },
    ];

    const subjectData = [
        { name: 'Mathematics', value: 85 },
        { name: 'Physics', value: 78 },
        { name: 'History', value: 92 },
        { name: 'Literature', value: 88 },
    ];

    const COLORS = ['#4f46e5', '#f59e0b', '#10b981', '#8b5cf6'];

    const [recentActivity] = useState([
        { id: 1, title: "New assignment submission in Physics", time: "1 hour ago", type: "submission" },
        { id: 2, parent: "Parent meeting scheduled", time: "3 hours ago", type: "meeting" },
        { id: 3, student: "Student focus score dropped", time: "5 hours ago", type: "focus" },
        { id: 4, lesson: "Lesson completed: Algebra Fundamentals", time: "1 day ago", type: "lesson" }
    ]);

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="text-center mb-12">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Welcome Back, Sarah!</h1>
                <p className="text-gray-600 max-w-2xl mx-auto">Manage your classes, track student progress, and create engaging lessons.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {stats.map((stat, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-xl bg-${stat.color}-100`}>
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
                        <h2 className="text-xl font-bold text-gray-800">Class Performance Overview</h2>
                        <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium hover:underline">View Detailed Report</button>
                    </div>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart
                                data={performanceData}
                                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Line type="monotone" dataKey="progress" name="Student Progress %" stroke="#4f46e5" activeDot={{ r: 8 }} />
                                <Line type="monotone" dataKey="assignments" name="Assignments Completed" stroke="#8b5cf6" />
                            </LineChart>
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
                            <h2 className="text-xl font-bold text-gray-800">Class Performance Overview</h2>
                            <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium hover:underline">View Detailed Report</button>
                        </div>
                        <div className="h-80 flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl">
                            <div className="text-center">
                                <BarChart2 size={64} className="mx-auto mb-4 text-indigo-300" />
                                <h3 className="text-xl font-semibold text-gray-700 mb-2">Performance Visualization</h3>
                                <p className="text-gray-500 max-w-md">Class performance metrics will appear here to help you track student progress.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                    <h2 className="text-xl font-bold text-gray-800 mb-6">Recent Activity</h2>
                    <div className="space-y-5">
                        {recentActivity.map((activity) => (
                            <div key={activity.id} className="flex items-start gap-4 pb-5 border-b border-gray-100 last:border-0 last:pb-0">
                                <div className="mt-1 p-3 bg-indigo-100 rounded-xl">
                                    {activity.type === 'submission' && <FileText size={20} className="text-indigo-600" />}
                                    {activity.type === 'meeting' && <Calendar size={20} className="text-indigo-600" />}
                                    {activity.type === 'focus' && <Eye size={20} className="text-indigo-600" />}
                                    {activity.type === 'lesson' && <Book size={20} className="text-indigo-600" />}
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-gray-800">{activity.title || activity.parent || activity.student || activity.lesson}</h3>
                                    <p className="text-sm text-gray-500">{activity.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const LessonsPage = () => {
    const [lessons] = useState([
        { id: 1, title: "Introduction to Physics", subject: "Physics", grade_level: "10", students_completed: 24, total_students: 30, avg_score: 88 },
        { id: 2, title: "Algebra Fundamentals", subject: "Mathematics", grade_level: "10", students_completed: 18, total_students: 30, avg_score: 76 },
        { id: 3, title: "World History: Ancient Civilizations", subject: "History", grade_level: "10", students_completed: 28, total_students: 30, avg_score: 92 }
    ]);

    const [analytics] = useState([
        { subject: "Physics 101", completion: 85, color: "indigo" },
        { subject: "Mathematics 101", completion: 60, color: "blue" },
        { subject: "History 101", completion: 93, color: "green" }
    ]);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-800">Lesson Management</h2>
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 text-sm font-medium">
                    Create New Lesson
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h3 className="font-medium text-gray-800 mb-6">Your Lessons</h3>
                    <div className="space-y-4">
                        {lessons.map((lesson) => (
                            <LessonItem key={lesson.id} lesson={lesson} />
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h3 className="font-medium text-gray-800 mb-6">Lesson Analytics</h3>
                    <div className="space-y-5">
                        {analytics.map((item, index) => (
                            <div key={index} className="p-4 bg-gray-50 rounded-lg">
                                <div className="flex justify-between mb-2">
                                    <span className="font-medium text-gray-700">{item.subject}</span>
                                    <span className="text-gray-600">{item.completion}% avg. completion</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2.5">
                                    <div className={`bg-${item.color}-500 h-2.5 rounded-full`} style={{ width: `${item.completion}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <h3 className="font-medium text-gray-800 mt-6 mb-4">Quick Actions</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <button className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-sm font-medium flex items-center justify-center">
                            <Play size={16} className="mr-2" />
                            Preview Lesson
                        </button>
                        <button className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-sm font-medium flex items-center justify-center">
                            <Book size={16} className="mr-2" />
                            Edit Content
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const LessonItem = ({ lesson }) => (
    <div className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200">
        <div className="bg-indigo-100 p-3 rounded-lg mr-4">
            <Book className="text-indigo-600" size={24} />
        </div>
        <div className="flex-1">
            <h4 className="font-medium text-gray-800">{lesson.title}</h4>
            <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                <span>{lesson.subject}</span>
                <span>Grade {lesson.grade_level}</span>
            </div>
        </div>
        <div className="text-right">
            <div className="font-medium text-gray-800">{lesson.students_completed}/{lesson.total_students}</div>
            <div className="text-sm text-gray-600">completed</div>
            <div className="text-sm font-medium text-green-600 mt-1">Avg: {lesson.avg_score}%</div>
        </div>
    </div>
);

const AssignmentsPage = () => {
    const [assignments] = useState([
        { id: 1, title: "Physics Problem Set", subject: "Physics", due_date: "2025-12-01", submissions: 24, total_students: 30, avg_grade: 82, status: "active" },
        { id: 2, title: "History Essay", subject: "History", due_date: "2025-12-05", submissions: 18, total_students: 30, avg_grade: 78, status: "active" },
        { id: 3, title: "Math Quiz", subject: "Mathematics", due_date: "2025-11-30", submissions: 30, total_students: 30, avg_grade: 85, status: "graded" }
    ]);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-800">Assignment Management</h2>
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 text-sm font-medium">
                    Create New Assignment
                </button>
            </div>

            <div className="space-y-4">
                {assignments.map((assignment) => (
                    <AssignmentItem key={assignment.id} assignment={assignment} />
                ))}
            </div>
        </div>
    );
};

const AssignmentItem = ({ assignment }) => {
    const getStatusColor = (status) => {
        switch (status) {
            case 'active': return 'bg-green-100 text-green-800';
            case 'graded': return 'bg-blue-100 text-blue-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-medium text-gray-800 text-lg">{assignment.title}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(assignment.status)}`}>
                            {assignment.status === 'active' ? 'Active' : 'Graded'}
                        </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>{assignment.subject}</span>
                        <div className="flex items-center gap-1">
                            <Calendar size={16} />
                            <span>Due: {assignment.due_date}</span>
                        </div>
                    </div>
                </div>
                <div className="text-right">
                    <div className="font-semibold text-gray-800 text-lg">{assignment.avg_grade}%</div>
                    <div className="text-sm text-gray-600">avg. grade</div>
                </div>
            </div>

            <div className="mt-5">
                <div className="flex justify-between mb-2">
                    <span className="font-medium text-gray-700">Submissions</span>
                    <span className="text-gray-600">{assignment.submissions}/{assignment.total_students}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div
                        className="bg-indigo-500 h-2.5 rounded-full"
                        style={{ width: `${(assignment.submissions / assignment.total_students) * 100}%` }}
                    ></div>
                </div>
            </div>

            <div className="flex gap-3 mt-5">
                <button className="flex-1 px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-sm font-medium flex items-center justify-center">
                    <FileText size={16} className="mr-2" />
                    View Submissions
                </button>
                <button className="flex-1 px-3 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 text-sm font-medium flex items-center justify-center">
                    <BarChart2 size={16} className="mr-2" />
                    {assignment.status === 'graded' ? 'View Grades' : 'Grade Assignments'}
                </button>
            </div>
        </div>
    );
};

const AnalyticsPage = () => {
    const [analyticsData] = useState({
        overallProgress: 82,
        subjectProgress: [
            { name: "Physics", progress: 85, students: 30, color: "indigo" },
            { name: "Mathematics", progress: 78, students: 30, color: "blue" },
            { name: "History", progress: 88, students: 30, color: "green" },
            { name: "Literature", progress: 92, students: 30, color: "purple" }
        ],
        recentActivity: [
            { student: "Alex Johnson", action: "Completed Physics Lesson", time: "2 hours ago", score: 95 },
            { student: "Maria Garcia", action: "Submitted Math Quiz", time: "3 hours ago", score: 88 },
            { student: "James Wilson", action: "Started History Essay", time: "5 hours ago", score: null }
        ]
    });

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-800">Class Analytics</h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <h3 className="font-medium text-gray-800 mb-6">Overall Class Progress</h3>
                        <div className="flex items-center justify-center mb-6">
                            <div className="relative w-48 h-48">
                                <svg className="w-full h-full" viewBox="0 0 100 100">
                                    <circle
                                        className="text-gray-200 stroke-current"
                                        strokeWidth="10"
                                        cx="50"
                                        cy="50"
                                        r="40"
                                        fill="transparent"
                                    ></circle>
                                    <circle
                                        className="text-indigo-500 stroke-current"
                                        strokeWidth="10"
                                        strokeLinecap="round"
                                        cx="50"
                                        cy="50"
                                        r="40"
                                        fill="transparent"
                                        strokeDasharray="251.2"
                                        strokeDashoffset={251.2 - (251.2 * analyticsData.overallProgress) / 100}
                                        transform="rotate(-90 50 50)"
                                    ></circle>
                                    <text
                                        x="50"
                                        y="50"
                                        fontFamily="sans-serif"
                                        fontSize="20"
                                        textAnchor="middle"
                                        alignmentBaseline="middle"
                                        fill="#6366f1"
                                    >
                                        {analyticsData.overallProgress}%
                                    </text>
                                </svg>
                            </div>
                        </div>
                        <div className="text-center">
                            <p className="text-gray-600">Average progress across all subjects</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h3 className="font-medium text-gray-800 mb-6">Progress by Subject</h3>
                    <div className="space-y-5">
                        {analyticsData.subjectProgress.map((subject, index) => (
                            <div key={index}>
                                <div className="flex justify-between mb-2">
                                    <span className="font-medium text-gray-700">{subject.name}</span>
                                    <span className="text-gray-600">{subject.progress}%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2.5">
                                    <div
                                        className={`bg-${subject.color}-500 h-2.5 rounded-full`}
                                        style={{ width: `${subject.progress}%` }}
                                    ></div>
                                </div>
                                <div className="text-xs text-gray-500 mt-1">{subject.students} students</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="font-medium text-gray-800 mb-6">Recent Student Activity</h3>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="text-left py-3 text-gray-600 font-medium">Student</th>
                                <th className="text-left py-3 text-gray-600 font-medium">Activity</th>
                                <th className="text-left py-3 text-gray-600 font-medium">Time</th>
                                <th className="text-left py-3 text-gray-600 font-medium">Score</th>
                            </tr>
                        </thead>
                        <tbody>
                            {analyticsData.recentActivity.map((activity, index) => (
                                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                    <td className="py-4 font-medium text-gray-800">{activity.student}</td>
                                    <td className="py-4 text-gray-600">{activity.action}</td>
                                    <td className="py-4 text-gray-500">{activity.time}</td>
                                    <td className="py-4">
                                        {activity.score ? (
                                            <span className="font-semibold text-indigo-600">{activity.score}%</span>
                                        ) : (
                                            <span className="text-gray-500">In progress</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const MonitoringPage = () => {
    const [monitoringData] = useState({
        safetyAlerts: [
            { id: 1, student: "Alex Johnson", issue: "Phone detected during test", time: "10 mins ago", severity: "high" },
            { id: 2, student: "Maria Garcia", issue: "Focus score dropped", time: "1 hour ago", severity: "medium" }
        ],
        focusStats: {
            avgFocus: 87,
            offTask: 12,
            totalSessions: 45
        }
    });

    const getSeverityColor = (severity) => {
        switch (severity) {
            case 'high': return 'bg-red-100 text-red-800';
            case 'medium': return 'bg-yellow-100 text-yellow-800';
            case 'low': return 'bg-blue-100 text-blue-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-800">Student Monitoring</h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h3 className="font-medium text-gray-800 mb-6">Safety Alerts</h3>
                    <div className="space-y-4">
                        {monitoringData.safetyAlerts.map((alert) => (
                            <div key={alert.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                                <div className="flex justify-between">
                                    <h4 className="font-medium text-gray-800">{alert.student}</h4>
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(alert.severity)}`}>
                                        {alert.severity}
                                    </span>
                                </div>
                                <p className="text-gray-600 mt-2">{alert.issue}</p>
                                <p className="text-sm text-gray-500 mt-2">{alert.time}</p>
                                <div className="flex gap-2 mt-3">
                                    <button className="px-3 py-1.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-sm font-medium">
                                        View Details
                                    </button>
                                    <button className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 text-sm font-medium">
                                        Resolve
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h3 className="font-medium text-gray-800 mb-6">Focus Analytics</h3>
                    <div className="space-y-6">
                        <div className="text-center">
                            <div className="text-3xl font-semibold text-indigo-600 mb-2">{monitoringData.focusStats.avgFocus}%</div>
                            <p className="text-gray-600">Average Focus Score</p>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-semibold text-yellow-600 mb-2">{monitoringData.focusStats.offTask}</div>
                            <p className="text-gray-600">Off-Task Incidents</p>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-semibold text-green-600 mb-2">{monitoringData.focusStats.totalSessions}</div>
                            <p className="text-gray-600">Total Sessions Today</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h3 className="font-medium text-gray-800 mb-6">Monitoring Tools</h3>
                    <div className="space-y-4">
                        <div className="p-4 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-3 mb-2">
                                <Eye className="text-indigo-600" size={20} />
                                <span className="font-medium text-gray-800">Screen Monitoring</span>
                            </div>
                            <p className="text-sm text-gray-600">Detect unauthorized screen recording</p>
                            <div className="flex justify-between items-center mt-3">
                                <span className="text-sm text-gray-600">Enabled</span>
                                <div className="w-10 h-5 bg-indigo-500 rounded-full relative">
                                    <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 right-0.5"></div>
                                </div>
                            </div>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-3 mb-2">
                                <AlertTriangle className="text-yellow-600" size={20} />
                                <span className="font-medium text-gray-800">Phone Detection</span>
                            </div>
                            <p className="text-sm text-gray-600">Alert when phone usage detected</p>
                            <div className="flex justify-between items-center mt-3">
                                <span className="text-sm text-gray-600">Enabled</span>
                                <div className="w-10 h-5 bg-yellow-500 rounded-full relative">
                                    <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 right-0.5"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="font-medium text-gray-800 mb-6">Live Student Status</h3>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="text-left py-3 text-gray-600 font-medium">Student</th>
                                <th className="text-left py-3 text-gray-600 font-medium">Current Activity</th>
                                <th className="text-left py-3 text-gray-600 font-medium">Focus Score</th>
                                <th className="text-left py-3 text-gray-600 font-medium">Status</th>
                                <th className="text-left py-3 text-gray-600 font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                <td className="py-4 font-medium text-gray-800">Alex Johnson</td>
                                <td className="py-4 text-gray-600">Physics Lesson</td>
                                <td className="py-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-24 bg-gray-200 rounded-full h-2">
                                            <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                                        </div>
                                        <span className="text-gray-800">92%</span>
                                    </div>
                                </td>
                                <td className="py-4">
                                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">Focused</span>
                                </td>
                                <td className="py-4">
                                    <button className="px-3 py-1.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-sm font-medium">
                                        Message
                                    </button>
                                </td>
                            </tr>
                            <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                <td className="py-4 font-medium text-gray-800">Maria Garcia</td>
                                <td className="py-4 text-gray-600">Math Assignment</td>
                                <td className="py-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-24 bg-gray-200 rounded-full h-2">
                                            <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                                        </div>
                                        <span className="text-gray-800">65%</span>
                                    </div>
                                </td>
                                <td className="py-4">
                                    <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">Distracted</span>
                                </td>
                                <td className="py-4">
                                    <button className="px-3 py-1.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-sm font-medium">
                                        Message
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const SchedulePage = () => {
    const [events] = useState([
        { id: 1, title: "Physics 101", day: "Monday", time: "10:00 AM - 11:30 AM", location: "Room 205" },
        { id: 2, title: "Mathematics 101", day: "Tuesday", time: "2:00 PM - 3:30 PM", location: "Room 302" },
        { id: 3, title: "History 101", day: "Wednesday", time: "9:00 AM - 10:30 AM", location: "Room 108" },
        { id: 4, title: "Literature 101", day: "Thursday", time: "1:00 PM - 2:30 PM", location: "Room 215" }
    ]);

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-800">Class Schedule</h2>
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 text-sm font-medium">
                    Add Event
                </button>
            </div>

            <div className="space-y-4">
                {events.map((event) => (
                    <div key={event.id} className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                        <div className="bg-indigo-100 p-3 rounded-lg mr-4">
                            <Clock className="text-indigo-600" size={24} />
                        </div>
                        <div className="flex-1">
                            <h3 className="font-medium text-gray-800">{event.title}</h3>
                            <p className="text-sm text-gray-600">{event.day}, {event.time}</p>
                            <p className="text-xs text-gray-500 mt-1">{event.location}</p>
                        </div>
                        <div className="flex gap-2">
                            <button className="px-3 py-1.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-sm font-medium">
                                Edit
                            </button>
                            <button className="px-3 py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 text-sm font-medium">
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const ClassroomPage = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Virtual Classroom</h2>
            <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 text-sm font-medium">
                Start Class
            </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-lg p-5 hover:shadow-sm transition-shadow duration-200">
                <div className="flex items-center mb-4">
                    <div className="p-3 bg-indigo-100 rounded-lg mr-4">
                        <Presentation className="text-indigo-600" size={24} />
                    </div>
                    <div>
                        <h3 className="font-medium text-gray-800">Live Class</h3>
                        <p className="text-sm text-gray-500">Start a new session</p>
                    </div>
                </div>
                <p className="text-gray-600 text-sm mb-4">Engage with students in real-time with interactive tools.</p>
                <button className="w-full px-3 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 text-sm font-medium">
                    Launch Classroom
                </button>
            </div>
            <div className="border border-gray-200 rounded-lg p-5 hover:shadow-sm transition-shadow duration-200">
                <div className="flex items-center mb-4">
                    <div className="p-3 bg-green-100 rounded-lg mr-4">
                        <Play className="text-green-600" size={24} />
                    </div>
                    <div>
                        <h3 className="font-medium text-gray-800">Recorded Sessions</h3>
                        <p className="text-sm text-gray-500">Access past classes</p>
                    </div>
                </div>
                <p className="text-gray-600 text-sm mb-4">Review and share previous classroom recordings.</p>
                <button className="w-full px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-sm font-medium">
                    View Recordings
                </button>
            </div>
            <div className="border border-gray-200 rounded-lg p-5 hover:shadow-sm transition-shadow duration-200">
                <div className="flex items-center mb-4">
                    <div className="p-3 bg-blue-100 rounded-lg mr-4">
                        <Users className="text-blue-600" size={24} />
                    </div>
                    <div>
                        <h3 className="font-medium text-gray-800">Student Management</h3>
                        <p className="text-sm text-gray-500">Manage class roster</p>
                    </div>
                </div>
                <p className="text-gray-600 text-sm mb-4">View and manage your students' participation.</p>
                <button className="w-full px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-sm font-medium">
                    Manage Students
                </button>
            </div>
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
                    <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
                        New Message
                    </button>
                </div>
                <div className="space-y-3">
                    {[1, 2, 3].map((item) => (
                        <div key={item} className="flex items-center p-3 rounded-lg hover:bg-gray-50 cursor-pointer border border-gray-100">
                            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-800 font-medium mr-3">
                                S{item}
                            </div>
                            <div className="flex-1">
                                <h4 className="font-medium text-gray-800">Student {item}</h4>
                                <p className="text-sm text-gray-500 truncate">Last message preview...</p>
                            </div>
                            <span className="text-xs text-gray-400">2h</span>
                        </div>
                    ))}
                </div>
            </div>
            <div className="md:w-2/3 border border-gray-200 rounded-lg p-4 flex flex-col">
                <div className="border-b border-gray-200 pb-4 mb-4">
                    <h3 className="font-medium text-gray-800">Student 1</h3>
                </div>
                <div className="flex-1 bg-gray-50 rounded-lg p-4 mb-4 min-h-[300px]">
                    <div className="space-y-3">
                        <div className="flex justify-start">
                            <div className="bg-white rounded-lg p-3 max-w-xs shadow-sm">
                                <p className="text-gray-800">Hi teacher, I had a question about the homework assignment.</p>
                                <p className="text-xs text-gray-500 mt-1">10:30 AM</p>
                            </div>
                        </div>
                        <div className="flex justify-end">
                            <div className="bg-indigo-600 text-white rounded-lg p-3 max-w-xs">
                                <p>Hello! What specifically would you like help with?</p>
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
                    <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 font-medium">
                        Send
                    </button>
                </div>
            </div>
        </div>
    </div>
);

export default TeacherDashboard;