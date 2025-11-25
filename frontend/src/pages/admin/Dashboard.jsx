const AdminDashboard = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [user, setUser] = useState({
        name: "Admin User",
        role: "System Administrator",
        profilePic: "AU"
    });

    useEffect(() => {
        // Mock notifications data
        setNotifications([
            { id: 1, message: "New teacher registration pending", time: "30 mins ago", type: "registration" },
            { id: 2, message: "System maintenance scheduled", time: "2 hours ago", type: "maintenance" },
            { id: 3, message: "Security alert detected", time: "5 hours ago", type: "security" }
        ]);
    }, []);

    return (
        <div className="flex min-h-screen">
            {/* Mobile menu button */}
            <button
                className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-white shadow-lg"
                onClick={() => setSidebarOpen(!sidebarOpen)}
            >
                {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <aside className={`w-64 bg-slate-900 text-white p-6 fixed h-full z-40 transform transition-transform duration-300 ease-in-out md:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="text-2xl font-bold mb-10 text-accent animate-fade-in">StudyBolt</div>
                <nav className="flex flex-col gap-4">
                    <NavLink icon={<School size={20} />} label="Schools" to="/admin" />
                    <NavLink icon={<Users size={20} />} label="Users" to="/admin/users" />
                    <NavLink icon={<Book size={20} />} label="Curriculum" to="/admin/curriculum" />
                    <NavLink icon={<FileText size={20} />} label="Reports" to="/admin/reports" />
                    <NavLink icon={<BarChart2 size={20} />} label="Analytics" to="/admin/analytics" />
                    <NavLink icon={<Shield size={20} />} label="Security" to="/admin/security" />
                    <NavLink icon={<CreditCard size={20} />} label="Payments" to="/admin/payments" />
                    <NavLink icon={<Settings size={20} />} label="Settings" to="/admin/settings" />
                    <NavLink icon={<FileText size={20} />} label="System Logs" to="/admin/system-logs" />
                    <NavLink icon={<BarChart2 size={20} />} label="User Activity" to="/admin/user-activity" />
                    <NavLink icon={<TrendingUp size={20} />} label="Performance" to="/admin/performance" />
                </nav>
            </aside>

            <main className="md:ml-64 flex-1 p-8 transition-all duration-300">
                <header className="flex justify-between items-center mb-8 animate-slide-in-down">
                    <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <Bell size={24} className="text-slate-600 cursor-pointer hover:text-accent transition-colors" />
                            {notifications.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                                    {notifications.length}
                                </span>
                            )}
                        </div>
                        <div className="text-right hidden md:block">
                            <div className="font-bold">{user.name}</div>
                            <div className="text-sm text-muted">{user.role}</div>
                        </div>
                        <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white font-bold animate-fade-in">
                            {user.profilePic}
                        </div>
                    </div>
                </header>

                <Routes>
                    <Route path="/" element={<DashboardHome />} />
                    <Route path="/users" element={<UsersPage />} />
                    <Route path="/schools" element={<SchoolsPage />} />
                    <Route path="/curriculum" element={<CurriculumPage />} />
                    <Route path="/reports" element={<ReportsPage />} />
                    <Route path="/analytics" element={<AnalyticsPage />} />
                    <Route path="/security" element={<SecurityPage />} />
                    <Route path="/payments" element={<PaymentsPage />} />
                    <Route path="/settings" element={<SettingsPage />} />
                    <Route path="/system-logs" element={<SystemLogsPage />} />
                    <Route path="/user-activity" element={<UserActivityPage />} />
                    <Route path="/performance" element={<PerformancePage />} />
                </Routes>
            </main>
        </div>
    );
};

const NavLink = ({ icon, label, to }) => (
    <Link
        to={to}
        className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/10 transition-all duration-300 transform hover:translate-x-2"
    >
        {icon}
        <span>{label}</span>
    </Link>
);

const DashboardHome = () => {
    const stats = [
        {
            title: "Total Schools",
            value: "24",
            change: "+3 this month",
            icon: <School size={20} className="text-indigo-600" />,
            color: "indigo",
            bgClass: "bg-indigo-50"
        },
        {
            title: "Active Users",
            value: "1,248",
            change: "+120 this week",
            icon: <Users size={20} className="text-blue-600" />,
            color: "blue",
            bgClass: "bg-blue-50"
        },
        {
            title: "System Status",
            value: "Operational",
            change: "All systems running",
            icon: <BarChart2 size={20} className="text-green-600" />,
            color: "green",
            bgClass: "bg-green-50"
        },
        {
            title: "Pending Requests",
            value: "7",
            change: "Awaiting approval",
            icon: <AlertTriangle size={20} className="text-amber-600" />,
            color: "amber",
            bgClass: "bg-amber-50"
        }
    ];

    // Sample data for charts
    const performanceData = [
        { name: 'Jan', usage: 4000, requests: 2400 },
        { name: 'Feb', usage: 3000, requests: 1398 },
        { name: 'Mar', usage: 2000, requests: 9800 },
        { name: 'Apr', usage: 2780, requests: 3908 },
        { name: 'May', usage: 1890, requests: 4800 },
        { name: 'Jun', usage: 2390, requests: 3800 },
    ];

    const systemStatusData = [
        { name: 'Operational', value: 85 },
        { name: 'Degraded', value: 10 },
        { name: 'Maintenance', value: 5 },
    ];

    const COLORS = ['#4f46e5', '#f59e0b', '#10b981'];

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="text-center mb-12">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Admin Dashboard</h1>
                <p className="text-gray-600 max-w-2xl mx-auto">Manage the entire platform, monitor system performance, and oversee user activities.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {stats.map((stat, index) => (
                    <div key={stat.title} className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-xl ${stat.bgClass}`}>
                                {stat.icon}
                            </div>
                        </div>
                        <h3 className="font-medium text-gray-600 mb-1">{stat.title}</h3>
                        <div className={`text-2xl font-bold text-${stat.color}-600 mb-1`}>{stat.value}</div>
                        <div className="text-sm text-gray-500">{stat.change}</div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 lg:col-span-2">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-gray-800">System Performance</h3>
                        <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium hover:underline">View Report</button>
                    </div>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={performanceData}
                                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="usage" name="System Usage" fill="#4f46e5" />
                                <Bar dataKey="requests" name="API Requests" fill="#8b5cf6" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-6">System Status Distribution</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={systemStatusData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="value"
                                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                >
                                    {systemStatusData.map((entry, index) => (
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
                <div className="space-y-8">
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                        <h3 className="text-xl font-bold text-gray-800 mb-6">Recent Activity</h3>
                        <div className="space-y-5">
                            <div className="flex items-start">
                                <div className="bg-indigo-100 p-3 rounded-xl mr-4">
                                    <User className="text-indigo-600" size={20} />
                                </div>
                                <div className="flex-1">
                                    <div className="font-semibold text-gray-800">New user registered</div>
                                    <div className="text-sm text-gray-500">Sarah Teacher joined the platform</div>
                                    <div className="text-xs text-gray-400 mt-1">2 hours ago</div>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <div className="bg-green-100 p-3 rounded-xl mr-4">
                                    <CheckCircle className="text-green-600" size={20} />
                                </div>
                                <div className="flex-1">
                                    <div className="font-semibold text-gray-800">Payment processed</div>
                                    <div className="text-sm text-gray-500">Subscription payment received</div>
                                    <div className="text-xs text-gray-400 mt-1">5 hours ago</div>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <div className="bg-amber-100 p-3 rounded-xl mr-4">
                                    <AlertTriangle className="text-amber-600" size={20} />
                                </div>
                                <div className="flex-1">
                                    <div className="font-semibold text-gray-800">Security alert</div>
                                    <div className="text-sm text-gray-500">Unusual login attempt detected</div>
                                    <div className="text-xs text-gray-400 mt-1">1 day ago</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 lg:col-span-2">
                    <h3 className="text-xl font-bold text-gray-800 mb-6">Quick Actions</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <button className="flex flex-col items-center justify-center p-5 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl hover:from-indigo-100 hover:to-purple-100 transition-all duration-300 group">
                            <Settings className="text-indigo-600 mb-3 group-hover:scale-110 transition-transform" size={24} />
                            <span className="text-sm font-semibold text-gray-700">Settings</span>
                        </button>
                        <button className="flex flex-col items-center justify-center p-5 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl hover:from-indigo-100 hover:to-purple-100 transition-all duration-300 group">
                            <Shield className="text-indigo-600 mb-3 group-hover:scale-110 transition-transform" size={24} />
                            <span className="text-sm font-semibold text-gray-700">Security</span>
                        </button>
                        <button className="flex flex-col items-center justify-center p-5 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl hover:from-indigo-100 hover:to-purple-100 transition-all duration-300 group">
                            <FileText className="text-indigo-600 mb-3 group-hover:scale-110 transition-transform" size={24} />
                            <span className="text-sm font-semibold text-gray-700">Reports</span>
                        </button>
                        <button className="flex flex-col items-center justify-center p-5 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl hover:from-indigo-100 hover:to-purple-100 transition-all duration-300 group">
                            <Users className="text-indigo-600 mb-3 group-hover:scale-110 transition-transform" size={24} />
                            <span className="text-sm font-semibold text-gray-700">Users</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const UsersPage = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                // In a real app, you would fetch users from the API
                const mockUsers = [
                    { id: 1, name: "Alex Johnson", email: "alex@example.com", role: "student", status: "active" },
                    { id: 2, name: "Sarah Teacher", email: "sarah@example.com", role: "teacher", status: "active" },
                    { id: 3, name: "Mike Admin", email: "mike@example.com", role: "admin", status: "active" },
                    { id: 4, name: "Parent User", email: "parent@example.com", role: "parent", status: "pending" }
                ];
                setUsers(mockUsers);
            } catch (error) {
                console.error("Error fetching users:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    return (
        <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">User Management</h2>
                <button className="btn btn-accent">Add New User</button>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent"></div>
                </div>
            ) : (
                <div className="card">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b">
                                    <th className="text-left py-3">Name</th>
                                    <th className="text-left py-3">Email</th>
                                    <th className="text-left py-3">Role</th>
                                    <th className="text-left py-3">Status</th>
                                    <th className="text-left py-3">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user) => (
                                    <tr key={user.id} className="border-b hover:bg-slate-50 transition-colors">
                                        <td className="py-3 font-medium">{user.name}</td>
                                        <td className="py-3">{user.email}</td>
                                        <td className="py-3">
                                            <span className="px-2 py-1 bg-accent/10 text-accent rounded-full text-xs capitalize">
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="py-3">
                                            <span className={`px-2 py-1 rounded-full text-xs ${user.status === 'active' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
                                                }`}>
                                                {user.status}
                                            </span>
                                        </td>
                                        <td className="py-3">
                                            <div className="flex gap-2">
                                                <button className="btn btn-outline btn-sm">Edit</button>
                                                <button className="btn btn-error btn-sm">Delete</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

const SchoolsPage = () => {
    const [schools, setSchools] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSchools = async () => {
            try {
                // In a real app, you would fetch schools from the API
                const mockSchools = [
                    { id: 1, name: "Greenwood High School", students: 1200, teachers: 45, admins: 5 },
                    { id: 2, name: "Riverside Elementary", students: 800, teachers: 30, admins: 3 },
                    { id: 3, name: "Mountainview Academy", students: 650, teachers: 25, admins: 4 }
                ];
                setSchools(mockSchools);
            } catch (error) {
                console.error("Error fetching schools:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchSchools();
    }, []);

    return (
        <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">School Management</h2>
                <button className="btn btn-accent">Add New School</button>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {schools.map((school) => (
                        <div key={school.id} className="card hover:shadow-xl transition-all duration-300">
                            <h3 className="font-bold text-lg mb-4">{school.name}</h3>
                            <div className="space-y-3">
                                <div className="flex justify-between">
                                    <span className="text-muted">Students</span>
                                    <span className="font-bold">{school.students}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted">Teachers</span>
                                    <span className="font-bold">{school.teachers}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted">Admins</span>
                                    <span className="font-bold">{school.admins}</span>
                                </div>
                            </div>
                            <div className="flex gap-2 mt-4">
                                <button className="btn btn-outline flex-1">View</button>
                                <button className="btn btn-accent flex-1">Manage</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

const CurriculumPage = () => (
    <div className="animate-fade-in">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Curriculum Management</h2>
            <button className="btn btn-accent">Create New Curriculum</button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
                <div className="card">
                    <h3 className="font-bold text-lg mb-4">Active Curricula</h3>
                    <div className="space-y-4">
                        {[1, 2, 3].map((item) => (
                            <div key={item} className="flex items-center p-4 border border-slate-200 rounded-lg hover:shadow-md transition-all duration-300">
                                <div className="bg-accent/10 p-3 rounded-lg mr-4">
                                    <Book className="text-accent" size={24} />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-bold">Grade 10 Science Curriculum</h4>
                                    <div className="flex items-center gap-4 text-sm text-muted mt-1">
                                        <span>Physics, Chemistry, Biology</span>
                                        <span>24 Lessons</span>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button className="btn btn-outline btn-sm">Edit</button>
                                    <button className="btn btn-accent btn-sm">Deploy</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="card">
                <h3 className="font-bold text-lg mb-4">Curriculum Tools</h3>
                <div className="space-y-4">
                    <button className="btn btn-outline w-full flex items-center justify-center">
                        <FileText size={16} className="mr-2" />
                        Import Curriculum
                    </button>
                    <button className="btn btn-outline w-full flex items-center justify-center">
                        <Globe size={16} className="mr-2" />
                        Global Standards
                    </button>
                    <button className="btn btn-outline w-full flex items-center justify-center">
                        <TrendingUp size={16} className="mr-2" />
                        Performance Analytics
                    </button>
                </div>

                <h3 className="font-bold text-lg mt-6 mb-4">Recent Updates</h3>
                <div className="space-y-3">
                    <div className="p-3 bg-slate-50 rounded-lg">
                        <div className="font-medium">Physics Curriculum Updated</div>
                        <div className="text-sm text-muted">2 hours ago</div>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                        <div className="font-medium">New Math Standards Added</div>
                        <div className="text-sm text-muted">1 day ago</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const ReportsPage = () => (
    <div className="animate-fade-in">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Reports & Analytics</h2>
            <button className="btn btn-accent">Generate Report</button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card">
                <h3 className="font-bold text-lg mb-4">System Usage Report</h3>
                <div className="space-y-4">
                    <div className="p-4 bg-primary/5 rounded-lg">
                        <div className="flex justify-between mb-2">
                            <span className="font-medium">Daily Active Users</span>
                            <span className="font-bold text-primary">1,248</span>
                        </div>
                        <div className="text-sm text-muted">↑ 12% from yesterday</div>
                    </div>
                    <div className="p-4 bg-secondary/5 rounded-lg">
                        <div className="flex justify-between mb-2">
                            <span className="font-medium">Lesson Completions</span>
                            <span className="font-bold text-secondary">342</span>
                        </div>
                        <div className="text-sm text-muted">↑ 8% from yesterday</div>
                    </div>
                    <div className="p-4 bg-success/5 rounded-lg">
                        <div className="flex justify-between mb-2">
                            <span className="font-medium">Assignment Submissions</span>
                            <span className="font-bold text-success">298</span>
                        </div>
                        <div className="text-sm text-muted">↑ 15% from yesterday</div>
                    </div>
                </div>
            </div>

            <div className="card">
                <h3 className="font-bold text-lg mb-4">Export Options</h3>
                <div className="space-y-3">
                    <button className="btn btn-outline w-full flex items-center justify-center">
                        <FileText size={16} className="mr-2" />
                        Export as PDF
                    </button>
                    <button className="btn btn-outline w-full flex items-center justify-center">
                        <FileText size={16} className="mr-2" />
                        Export as CSV
                    </button>
                    <button className="btn btn-outline w-full flex items-center justify-center">
                        <FileText size={16} className="mr-2" />
                        Export as Excel
                    </button>
                </div>

                <h3 className="font-bold text-lg mt-6 mb-4">Scheduled Reports</h3>
                <div className="space-y-3">
                    <div className="p-3 bg-slate-50 rounded-lg">
                        <div className="font-medium">Weekly Usage Report</div>
                        <div className="text-sm text-muted">Every Monday at 9:00 AM</div>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                        <div className="font-medium">Monthly Performance Report</div>
                        <div className="text-sm text-muted">First day of each month</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const AnalyticsPage = () => (
    <div className="animate-fade-in">
        <h2 className="text-2xl font-bold mb-6">System Analytics</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2">
                <div className="card">
                    <h3 className="font-bold text-lg mb-4">User Engagement Over Time</h3>
                    <div className="h-64 flex items-center justify-center bg-slate-50 rounded-lg">
                        <div className="text-center text-muted">
                            <BarChart2 size={48} className="mx-auto mb-2" />
                            <p>Engagement chart visualization</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card">
                <h3 className="font-bold text-lg mb-4">Key Metrics</h3>
                <div className="space-y-4">
                    <div className="p-4 bg-primary/5 rounded-lg">
                        <div className="text-2xl font-bold text-primary mb-1">89%</div>
                        <div className="text-muted">User Retention</div>
                    </div>
                    <div className="p-4 bg-secondary/5 rounded-lg">
                        <div className="text-2xl font-bold text-secondary mb-1">4.8/5</div>
                        <div className="text-muted">User Satisfaction</div>
                    </div>
                    <div className="p-4 bg-success/5 rounded-lg">
                        <div className="text-2xl font-bold text-success mb-1">99.9%</div>
                        <div className="text-muted">Uptime</div>
                    </div>
                </div>
            </div>
        </div>

        <div className="card">
            <h3 className="font-bold text-lg mb-4">Geographic Distribution</h3>
            <div className="h-64 flex items-center justify-center bg-slate-50 rounded-lg">
                <div className="text-center text-muted">
                    <Globe size={48} className="mx-auto mb-2" />
                    <p>World map visualization</p>
                </div>
            </div>
        </div>
    </div>
);

const SecurityPage = () => (
    <div className="animate-fade-in">
        <h2 className="text-2xl font-bold mb-6">Security Management</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="card">
                <h3 className="font-bold text-lg mb-4">Security Status</h3>
                <div className="space-y-4">
                    <div className="p-4 bg-success/5 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                            <CheckCircle className="text-success" size={20} />
                            <span className="font-medium">SSL Certificates</span>
                        </div>
                        <div className="text-sm text-muted">Valid until Dec 2026</div>
                    </div>
                    <div className="p-4 bg-success/5 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                            <CheckCircle className="text-success" size={20} />
                            <span className="font-medium">Firewall Protection</span>
                        </div>
                        <div className="text-sm text-muted">Active and up to date</div>
                    </div>
                    <div className="p-4 bg-warning/5 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                            <AlertTriangle className="text-warning" size={20} />
                            <span className="font-medium">Pending Updates</span>
                        </div>
                        <div className="text-sm text-muted">2 security patches available</div>
                    </div>
                </div>
            </div>

            <div className="card">
                <h3 className="font-bold text-lg mb-4">Recent Security Events</h3>
                <div className="space-y-3">
                    <div className="p-3 bg-slate-50 rounded-lg">
                        <div className="font-medium">Successful Login</div>
                        <div className="text-sm text-muted">Admin User - 2 hours ago</div>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                        <div className="font-medium">Failed Login Attempt</div>
                        <div className="text-sm text-muted">Unknown IP - 5 hours ago</div>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                        <div className="font-medium">Data Backup Completed</div>
                        <div className="text-sm text-muted">Automated backup - 1 day ago</div>
                    </div>
                </div>
            </div>

            <div className="card">
                <h3 className="font-bold text-lg mb-4">Security Tools</h3>
                <div className="space-y-3">
                    <button className="btn btn-outline w-full">Run Security Scan</button>
                    <button className="btn btn-outline w-full">Update Permissions</button>
                    <button className="btn btn-outline w-full">Review Audit Logs</button>
                    <button className="btn btn-error w-full">Emergency Lockdown</button>
                </div>
            </div>
        </div>
    </div>
);

const PaymentsPage = () => (
    <div className="animate-fade-in">
        <h2 className="text-2xl font-bold mb-6">Payment Management</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="card">
                <h3 className="font-bold text-lg mb-4">Financial Overview</h3>
                <div className="space-y-4">
                    <div className="p-4 bg-success/5 rounded-lg">
                        <div className="text-2xl font-bold text-success mb-1">$12,450</div>
                        <div className="text-muted">Monthly Revenue</div>
                    </div>
                    <div className="p-4 bg-primary/5 rounded-lg">
                        <div className="text-2xl font-bold text-primary mb-1">$8,750</div>
                        <div className="text-muted">Subscription Income</div>
                    </div>
                    <div className="p-4 bg-secondary/5 rounded-lg">
                        <div className="text-2xl font-bold text-secondary mb-1">$3,700</div>
                        <div className="text-muted">Marketplace Sales</div>
                    </div>
                </div>
            </div>

            <div className="card">
                <h3 className="font-bold text-lg mb-4">Recent Transactions</h3>
                <div className="space-y-3">
                    <div className="p-3 bg-slate-50 rounded-lg">
                        <div className="font-medium">Subscription Payment</div>
                        <div className="flex justify-between text-sm">
                            <span className="text-muted">Greenwood High School</span>
                            <span className="font-bold">+$1,200</span>
                        </div>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                        <div className="font-medium">Marketplace Sale</div>
                        <div className="flex justify-between text-sm">
                            <span className="text-muted">Educational Resource</span>
                            <span className="font-bold">+$45</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card">
                <h3 className="font-bold text-lg mb-4">Payment Tools</h3>
                <div className="space-y-3">
                    <button className="btn btn-outline w-full flex items-center justify-center">
                        <CreditCard size={16} className="mr-2" />
                        Process Refund
                    </button>
                    <button className="btn btn-outline w-full flex items-center justify-center">
                        <FileText size={16} className="mr-2" />
                        Generate Invoices
                    </button>
                    <button className="btn btn-outline w-full flex items-center justify-center">
                        <Settings size={16} className="mr-2" />
                        Payment Settings
                    </button>
                </div>
            </div>
        </div>
    </div>
);

const SettingsPage = () => {
    const [settings, setSettings] = useState({
        siteName: "StudyBolt Learning Platform",
        timezone: "UTC",
        language: "English",
        notifications: true,
        autoBackup: true,
        maintenanceMode: false
    });

    const handleSave = () => {
        // In a real app, you would save settings to the API
        console.log("Settings saved:", settings);
        alert("Settings saved successfully!");
    };

    return (
        <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">System Settings</h2>
                <button className="btn btn-accent" onClick={handleSave}>Save Changes</button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="card">
                    <h3 className="font-bold text-lg mb-4">General Settings</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Site Name</label>
                            <input
                                type="text"
                                value={settings.siteName}
                                onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Timezone</label>
                            <select
                                value={settings.timezone}
                                onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
                            >
                                <option value="UTC">UTC</option>
                                <option value="EST">Eastern Time</option>
                                <option value="PST">Pacific Time</option>
                                <option value="GMT">GMT</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
                            <select
                                value={settings.language}
                                onChange={(e) => setSettings({ ...settings, language: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
                            >
                                <option value="English">English</option>
                                <option value="Spanish">Spanish</option>
                                <option value="French">French</option>
                                <option value="German">German</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <h3 className="font-bold text-lg mb-4">System Configuration</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="font-medium">Email Notifications</div>
                                <div className="text-sm text-muted">Enable system notifications</div>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={settings.notifications}
                                    onChange={(e) => setSettings({ ...settings, notifications: e.target.checked })}
                                    className="sr-only peer"
                                />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                            </label>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="font-medium">Auto Backup</div>
                                <div className="text-sm text-muted">Daily database backups</div>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={settings.autoBackup}
                                    onChange={(e) => setSettings({ ...settings, autoBackup: e.target.checked })}
                                    className="sr-only peer"
                                />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                            </label>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="font-medium">Maintenance Mode</div>
                                <div className="text-sm text-muted">Temporarily disable access</div>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={settings.maintenanceMode}
                                    onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.checked })}
                                    className="sr-only peer"
                                />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                            </label>
                        </div>
                    </div>
                </div>

                <div className="card lg:col-span-2">
                    <h3 className="font-bold text-lg mb-4">System Tools</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <button className="btn btn-outline flex flex-col items-center justify-center p-6">
                            <Settings size={24} className="mb-2" />
                            <span>System Update</span>
                        </button>
                        <button className="btn btn-outline flex flex-col items-center justify-center p-6">
                            <Shield size={24} className="mb-2" />
                            <span>Security Scan</span>
                        </button>
                        <button className="btn btn-outline flex flex-col items-center justify-center p-6">
                            <FileText size={24} className="mb-2" />
                            <span>Export Data</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const SystemLogsPage = () => {
    const [logs, setLogs] = useState([
        { id: 1, level: "info", message: "User login successful", timestamp: "2023-05-15 14:30:22", user: "admin@example.com" },
        { id: 2, level: "warning", message: "Failed login attempt", timestamp: "2023-05-15 14:25:10", user: "unknown" },
        { id: 3, level: "error", message: "Database connection timeout", timestamp: "2023-05-15 14:15:45", user: "system" },
        { id: 4, level: "info", message: "Payment processed successfully", timestamp: "2023-05-15 14:10:33", user: "user@example.com" },
        { id: 5, level: "info", message: "New user registration", timestamp: "2023-05-15 14:05:12", user: "newuser@example.com" }
    ]);

    const getLevelClass = (level) => {
        switch (level) {
            case 'error': return 'bg-red-100 text-red-800';
            case 'warning': return 'bg-yellow-100 text-yellow-800';
            case 'info': return 'bg-blue-100 text-blue-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">System Logs</h2>
                <div className="flex gap-2">
                    <button className="btn btn-outline">Export Logs</button>
                    <button className="btn btn-accent">Clear Logs</button>
                </div>
            </div>

            <div className="card">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b">
                                <th className="text-left py-3 px-4">Timestamp</th>
                                <th className="text-left py-3 px-4">Level</th>
                                <th className="text-left py-3 px-4">Message</th>
                                <th className="text-left py-3 px-4">User</th>
                            </tr>
                        </thead>
                        <tbody>
                            {logs.map((log) => (
                                <tr key={log.id} className="border-b hover:bg-slate-50 transition-colors">
                                    <td className="py-3 px-4 text-sm">{log.timestamp}</td>
                                    <td className="py-3 px-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelClass(log.level)}`}>
                                            {log.level.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4">{log.message}</td>
                                    <td className="py-3 px-4 text-sm">{log.user}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const UserActivityPage = () => {
    const [activities, setActivities] = useState([
        { id: 1, user: "Alex Johnson", action: "Completed Physics Assignment", time: "2 hours ago", ip: "192.168.1.10" },
        { id: 2, user: "Sarah Teacher", action: "Created new curriculum", time: "5 hours ago", ip: "192.168.1.25" },
        { id: 3, user: "Mike Admin", action: "Updated system settings", time: "1 day ago", ip: "192.168.1.5" },
        { id: 4, user: "Parent User", action: "Viewed student progress", time: "1 day ago", ip: "192.168.1.42" },
        { id: 5, user: "Alex Johnson", action: "Started math lesson", time: "2 days ago", ip: "192.168.1.10" }
    ]);

    return (
        <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">User Activity Monitoring</h2>
                <button className="btn btn-accent">Refresh</button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-lg">Active Users</h3>
                        <div className="p-2 bg-green-100 rounded-lg">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        </div>
                    </div>
                    <div className="text-3xl font-bold text-green-600 mb-1">42</div>
                    <div className="text-sm text-muted">+5 from last hour</div>
                </div>

                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-lg">Peak Usage</h3>
                        <BarChart2 size={20} className="text-accent" />
                    </div>
                    <div className="text-3xl font-bold text-accent mb-1">14:00</div>
                    <div className="text-sm text-muted">Most active hour today</div>
                </div>

                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-lg">Avg. Session</h3>
                        <Clock size={20} className="text-primary" />
                    </div>
                    <div className="text-3xl font-bold text-primary mb-1">24m</div>
                    <div className="text-sm text-muted">Average session time</div>
                </div>
            </div>

            <div className="card">
                <h3 className="font-bold text-lg mb-4">Recent Activity</h3>
                <div className="space-y-4">
                    {activities.map((activity) => (
                        <div key={activity.id} className="flex items-center p-4 border border-slate-200 rounded-lg hover:shadow-md transition-all duration-300">
                            <div className="bg-accent/10 p-3 rounded-lg mr-4">
                                <User className="text-accent" size={20} />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold">{activity.user}</h4>
                                <div className="text-sm text-muted">{activity.action}</div>
                            </div>
                            <div className="text-right">
                                <div className="text-sm font-medium">{activity.time}</div>
                                <div className="text-xs text-muted">{activity.ip}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const PerformancePage = () => {
    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold mb-6">System Performance</h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-lg">CPU Usage</h3>
                        <div className="p-2 bg-blue-100 rounded-lg">
                            <BarChart2 size={20} className="text-blue-500" />
                        </div>
                    </div>
                    <div className="text-3xl font-bold text-blue-600 mb-1">42%</div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '42%' }}></div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-lg">Memory Usage</h3>
                        <div className="p-2 bg-purple-100 rounded-lg">
                            <BarChart2 size={20} className="text-purple-500" />
                        </div>
                    </div>
                    <div className="text-3xl font-bold text-purple-600 mb-1">68%</div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-purple-600 h-2 rounded-full" style={{ width: '68%' }}></div>
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-lg">Response Time</h3>
                        <div className="p-2 bg-green-100 rounded-lg">
                            <TrendingUp size={20} className="text-green-500" />
                        </div>
                    </div>
                    <div className="text-3xl font-bold text-green-600 mb-1">142ms</div>
                    <div className="text-sm text-muted">Average response time</div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="card">
                    <h3 className="font-bold text-lg mb-4">Performance Metrics</h3>
                    <div className="h-64 flex items-center justify-center bg-slate-50 rounded-lg">
                        <div className="text-center text-muted">
                            <BarChart2 size={48} className="mx-auto mb-2" />
                            <p>Performance chart visualization</p>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <h3 className="font-bold text-lg mb-4">System Health</h3>
                    <div className="space-y-4">
                        <div className="p-4 bg-success/5 rounded-lg">
                            <div className="flex justify-between mb-2">
                                <span className="font-medium">Database</span>
                                <span className="font-bold text-success">Operational</span>
                            </div>
                            <div className="text-sm text-muted">All systems normal</div>
                        </div>
                        <div className="p-4 bg-success/5 rounded-lg">
                            <div className="flex justify-between mb-2">
                                <span className="font-medium">API Services</span>
                                <span className="font-bold text-success">Operational</span>
                            </div>
                            <div className="text-sm text-muted">All services running</div>
                        </div>
                        <div className="p-4 bg-warning/5 rounded-lg">
                            <div className="flex justify-between mb-2">
                                <span className="font-medium">Cache</span>
                                <span className="font-bold text-warning">Degraded</span>
                            </div>
                            <div className="text-sm text-muted">Performance impacted</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;