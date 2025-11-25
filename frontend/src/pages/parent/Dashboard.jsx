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
    Target,
    Award,
    MessageSquare,
    Phone,
    Mail
} from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import Subscription from './Subscription';



const ParentDashboard = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [user, setUser] = useState({
        name: "Parent User",
        child: "Alex Johnson",
        profilePic: "PU"
    });

    useEffect(() => {
        // Mock notifications data
        setNotifications([
            { id: 1, message: "Alex completed Physics assignment", time: "2 hours ago", type: "completion" },
            { id: 2, message: "Behavior report updated", time: "1 day ago", type: "behavior" },
            { id: 3, message: "Upcoming parent-teacher meeting", time: "3 days ago", type: "meeting" }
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
                    <NavLink icon={<User size={20} />} label="Dashboard" to="/parent" />
                    <NavLink icon={<Award size={20} />} label="Child Progress" to="/parent/progress" />
                    <NavLink icon={<Shield size={20} />} label="Safety Monitor" to="/parent/safety" />
                    <NavLink icon={<TrendingUp size={20} />} label="Analytics" to="/parent/analytics" />
                    <NavLink icon={<Calendar size={20} />} label="Schedule" to="/parent/schedule" />
                    <NavLink icon={<MessageSquare size={20} />} label="Messages" to="/parent/messages" />
                    <NavLink icon={<Phone size={20} />} label="Contact Teachers" to="/parent/contact" />
                    <NavLink icon={<CreditCard size={20} />} label="Subscriptions" to="/parent/subscription" />
                    <NavLink icon={<Settings size={20} />} label="Settings" to="/parent/settings" />
                </nav>
            </aside>

            <main className="md:ml-64 flex-1 p-8 transition-all duration-300">
                <header className="flex justify-between items-center mb-8 pb-4 border-b border-gray-200">
                    <h1 className="text-2xl font-semibold text-gray-800">Parent Dashboard</h1>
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
                            <div className="text-sm text-gray-500">Monitoring {user.child}</div>
                        </div>
                        <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-medium">
                            {user.profilePic}
                        </div>
                    </div>
                </header>

                <Routes>
                    <Route path="/" element={<DashboardHome />} />
                    <Route path="/progress" element={<ProgressPage />} />
                    <Route path="/safety" element={<SafetyPage />} />
                    <Route path="/analytics" element={<Analytics />} />
                    <Route path="/schedule" element={<SchedulePage />} />
                    <Route path="/subscription" element={<Subscription />} />
                    <Route path="/messages" element={<MessagesPage />} />
                    <Route path="/contact" element={<ContactPage />} />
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
        { title: "Child's Overall Grade", value: "A-", subtitle: "87% average", color: "green", icon: <Award size={20} /> },
        { title: "Attendance Rate", value: "98%", subtitle: "This month", color: "indigo", icon: <CheckCircle size={20} /> },
        { title: "Behavior Score", value: "Excellent", subtitle: "No incidents", color: "blue", icon: <Shield size={20} /> },
        { title: "Focus Time", value: "12h 30m", subtitle: "This week", color: "purple", icon: <Target size={20} /> }
    ]);

    // Sample data for charts
    const progressData = [
        { name: 'Week 1', grade: 82 },
        { name: 'Week 2', grade: 85 },
        { name: 'Week 3', grade: 87 },
        { name: 'Week 4', grade: 89 },
        { name: 'Week 5', grade: 91 },
        { name: 'Week 6', grade: 88 },
        { name: 'Week 7', grade: 92 },
    ];

    const subjectData = [
        { name: 'Mathematics', value: 92 },
        { name: 'Physics', value: 78 },
        { name: 'History', value: 88 },
        { name: 'Literature', value: 95 },
    ];

    const COLORS = ['#4f46e5', '#f59e0b', '#10b981', '#8b5cf6'];

    const [recentActivity] = useState([
        { id: 1, title: "Alex completed Physics assignment", time: "2 hours ago", type: "completion" },
        { id: 2, title: "Behavior report updated", time: "1 day ago", type: "behavior" },
        { id: 3, title: "Math quiz score: 92%", time: "2 days ago", type: "grade" },
        { id: 4, title: "Focus session completed", time: "3 days ago", type: "focus" }
    ]);

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="text-center mb-12">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Welcome Back, Parent!</h1>
                <p className="text-gray-600 max-w-2xl mx-auto">Stay informed about your child's academic progress and school activities.</p>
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
                        <h2 className="text-xl font-bold text-gray-800">Child's Academic Progress</h2>
                        <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium hover:underline">View Detailed Report</button>
                    </div>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart
                                data={progressData}
                                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis domain={[70, 100]} />
                                <Tooltip />
                                <Legend />
                                <Line type="monotone" dataKey="grade" name="Grade %" stroke="#4f46e5" activeDot={{ r: 8 }} />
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
                            <h2 className="text-xl font-bold text-gray-800">Child's Weekly Progress</h2>
                            <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium hover:underline">View Detailed Report</button>
                        </div>
                        <div className="h-80 flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl">
                            <div className="text-center">
                                <TrendingUp size={64} className="mx-auto mb-4 text-indigo-300" />
                                <h3 className="text-xl font-semibold text-gray-700 mb-2">Progress Visualization</h3>
                                <p className="text-gray-500 max-w-md">Your child's academic progress chart will appear here to help you track their performance.</p>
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
                                    {activity.type === 'completion' && <CheckCircle size={20} className="text-indigo-600" />}
                                    {activity.type === 'behavior' && <AlertTriangle size={20} className="text-indigo-600" />}
                                    {activity.type === 'grade' && <Award size={20} className="text-indigo-600" />}
                                    {activity.type === 'focus' && <Shield size={20} className="text-indigo-600" />}
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-gray-800">{activity.title}</h3>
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

const ProgressPage = () => {
    const [progressData] = useState({
        overall: 87,
        subjects: [
            { name: "Mathematics", progress: 92, grade: "A", color: "indigo" },
            { name: "Physics", progress: 78, grade: "B+", color: "blue" },
            { name: "History", progress: 88, grade: "A-", color: "green" },
            { name: "Literature", progress: 95, grade: "A+", color: "purple" }
        ],
        recentActivity: [
            { subject: "Physics", activity: "Completed Lesson: Motion", date: "2 hours ago", score: 95 },
            { subject: "Mathematics", activity: "Submitted Quiz", date: "1 day ago", score: 88 },
            { subject: "History", activity: "Started Essay", date: "2 days ago", score: null }
        ]
    });

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-800">Child's Academic Progress</h2>
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 text-sm font-medium">
                    Export Report
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <h3 className="font-medium text-gray-800 mb-6">Overall Academic Progress</h3>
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
                                        className="text-green-500 stroke-current"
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
                                        fill="#10b981"
                                    >
                                        {progressData.overall}%
                                    </text>
                                </svg>
                            </div>
                        </div>
                        <div className="text-center">
                            <p className="text-gray-600">Keep up the great work, Alex!</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h3 className="font-medium text-gray-800 mb-6">Progress by Subject</h3>
                    <div className="space-y-5">
                        {progressData.subjects.map((subject, index) => (
                            <div key={index}>
                                <div className="flex justify-between mb-2">
                                    <span className="font-medium text-gray-700">{subject.name}</span>
                                    <span className="text-gray-600">{subject.progress}% ({subject.grade})</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2.5">
                                    <div
                                        className={`bg-${subject.color}-500 h-2.5 rounded-full`}
                                        style={{ width: `${subject.progress}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="font-medium text-gray-800 mb-6">Recent Activity</h3>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="text-left py-3 text-gray-600 font-medium">Subject</th>
                                <th className="text-left py-3 text-gray-600 font-medium">Activity</th>
                                <th className="text-left py-3 text-gray-600 font-medium">Date</th>
                                <th className="text-left py-3 text-gray-600 font-medium">Score</th>
                            </tr>
                        </thead>
                        <tbody>
                            {progressData.recentActivity.map((activity, index) => (
                                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                    <td className="py-4 font-medium text-gray-800">{activity.subject}</td>
                                    <td className="py-4 text-gray-600">{activity.activity}</td>
                                    <td className="py-4 text-gray-500">{activity.date}</td>
                                    <td className="py-4">
                                        {activity.score ? (
                                            <span className="font-semibold text-green-600">{activity.score}%</span>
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

const SafetyPage = () => {
    const [safetyData] = useState({
        status: "Excellent",
        lastChecked: "2 hours ago",
        incidents: 0,
        focusScore: 92,
        recentEvents: [
            { type: "Focus Session", description: "30-minute focused study session", time: "2 hours ago", status: "positive" },
            { type: "Screen Monitoring", description: "No unauthorized recording detected", time: "3 hours ago", status: "positive" },
            { type: "Phone Detection", description: "No phone usage detected", time: "4 hours ago", status: "positive" }
        ]
    });

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-800">Child Safety & Monitoring</h2>
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 text-sm font-medium">
                    Generate Report
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h3 className="font-medium text-gray-800 mb-6">Safety Status</h3>
                    <div className="text-center py-6">
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-4">
                            <Shield className="text-green-600" size={40} />
                        </div>
                        <div className="text-2xl font-semibold text-green-600 mb-2">{safetyData.status}</div>
                        <p className="text-gray-600">Last checked: {safetyData.lastChecked}</p>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h3 className="font-medium text-gray-800 mb-6">Incident Report</h3>
                    <div className="text-center py-6">
                        <div className="text-3xl font-semibold text-indigo-600 mb-2">{safetyData.incidents}</div>
                        <p className="text-gray-600">Incidents this week</p>
                        <div className="mt-4">
                            <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 font-medium">
                                View Details
                            </button>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h3 className="font-medium text-gray-800 mb-6">Focus Analytics</h3>
                    <div className="text-center py-6">
                        <div className="text-3xl font-semibold text-blue-600 mb-2">{safetyData.focusScore}%</div>
                        <p className="text-gray-600">Current focus score</p>
                        <div className="mt-4 w-full bg-gray-200 rounded-full h-2.5">
                            <div
                                className="bg-blue-500 h-2.5 rounded-full"
                                style={{ width: `${safetyData.focusScore}%` }}
                            ></div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="font-medium text-gray-800 mb-6">Recent Safety Events</h3>
                <div className="space-y-4">
                    {safetyData.recentEvents.map((event, index) => (
                        <div key={index} className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                            <div className={`p-2 rounded-full mr-4 ${event.status === "positive" ? "bg-green-100" : "bg-yellow-100"}`}>
                                {event.status === "positive" ? (
                                    <CheckCircle className="text-green-600" size={20} />
                                ) : (
                                    <AlertTriangle className="text-yellow-600" size={20} />
                                )}
                            </div>
                            <div className="flex-1">
                                <h4 className="font-medium text-gray-800">{event.type}</h4>
                                <p className="text-gray-600">{event.description}</p>
                            </div>
                            <div className="text-sm text-gray-500">{event.time}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const Analytics = () => {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Analytics</h2>
            <p className="text-gray-600">Analytics page content coming soon...</p>
        </div>
    );
};

const SchedulePage = () => {
    const [events] = useState([
        { id: 1, title: "Parent-Teacher Meeting", date: "Monday, Dec 15, 2025", time: "3:00 PM", location: "School Main Office" },
        { id: 2, title: "Science Fair", date: "Wednesday, Dec 17, 2025", time: "10:00 AM", location: "Gymnasium" },
        { id: 3, title: "Holiday Concert", date: "Friday, Dec 19, 2025", time: "7:00 PM", location: "Auditorium" }
    ]);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-800">Schedule & Events</h2>
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 text-sm font-medium">
                    Add Event
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <h3 className="font-medium text-gray-800 mb-6">Upcoming Events</h3>
                        <div className="space-y-4">
                            {events.map((event) => (
                                <div key={event.id} className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                                    <div className="bg-indigo-100 p-3 rounded-lg mr-4">
                                        <Calendar className="text-indigo-600" size={24} />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-medium text-gray-800">{event.title}</h3>
                                        <p className="text-sm text-gray-600">{event.date} at {event.time}</p>
                                        <p className="text-xs text-gray-500 mt-1">{event.location}</p>
                                    </div>
                                    <button className="px-3 py-1.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-sm font-medium">
                                        Details
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h3 className="font-medium text-gray-800 mb-6">Calendar</h3>
                    <div className="bg-gray-50 rounded-lg p-4 text-center">
                        <div className="text-lg font-semibold text-gray-800 mb-4">December 2025</div>
                        <div className="grid grid-cols-7 gap-1 text-sm mb-2">
                            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
                                <div key={index} className="font-medium text-gray-600 py-2">{day}</div>
                            ))}
                        </div>
                        <div className="grid grid-cols-7 gap-1">
                            {Array.from({ length: 31 }, (_, i) => (
                                <div
                                    key={i}
                                    className={`p-2 rounded-full text-sm ${i === 14 ? 'bg-indigo-600 text-white' : 'text-gray-700 hover:bg-gray-200'}`}
                                >
                                    {i + 1}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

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
                                <p className="text-gray-800">Hello! I wanted to update you on Alex's progress in Physics.</p>
                                <p className="text-xs text-gray-500 mt-1">10:30 AM</p>
                            </div>
                        </div>
                        <div className="flex justify-end">
                            <div className="bg-indigo-600 text-white rounded-lg p-3 max-w-xs">
                                <p>Thank you! How is he doing compared to the class average?</p>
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

const ContactPage = () => {
    const [teachers] = useState([
        { id: 1, name: "Sarah Johnson", subject: "Physics", email: "s.johnson@school.edu", phone: "+1 (555) 123-4567" },
        { id: 2, name: "Michael Chen", subject: "Mathematics", email: "m.chen@school.edu", phone: "+1 (555) 234-5678" },
        { id: 3, name: "Emma Rodriguez", subject: "History", email: "e.rodriguez@school.edu", phone: "+1 (555) 345-6789" }
    ]);

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Contact Teachers</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teachers.map((teacher) => (
                    <div key={teacher.id} className="border border-gray-200 rounded-lg p-5 hover:shadow-sm transition-shadow duration-200">
                        <div className="flex items-center mb-4">
                            <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-800 font-medium mr-4">
                                {teacher.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div>
                                <h3 className="font-medium text-gray-800">{teacher.name}</h3>
                                <p className="text-sm text-gray-600">{teacher.subject}</p>
                            </div>
                        </div>
                        <div className="space-y-2 mb-4">
                            <div className="flex items-center text-sm text-gray-600">
                                <Mail size={16} className="mr-2 text-gray-400" />
                                <span>{teacher.email}</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                                <Phone size={16} className="mr-2 text-gray-400" />
                                <span>{teacher.phone}</span>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <button className="flex-1 px-3 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 text-sm font-medium">
                                Message
                            </button>
                            <button className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-sm font-medium">
                                Call
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ParentDashboard;