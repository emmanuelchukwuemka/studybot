import { useState } from 'react';
import { Award, TrendingUp, Target, Book, FileText, BarChart2 } from 'lucide-react';
// Add recharts imports
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';

const Analytics = () => {
    // Sample data for charts
    const academicProgressData = [
        { month: 'Jan', grade: 82, attendance: 95 },
        { month: 'Feb', grade: 85, attendance: 96 },
        { month: 'Mar', grade: 87, attendance: 94 },
        { month: 'Apr', grade: 89, attendance: 97 },
        { month: 'May', grade: 91, attendance: 98 },
        { month: 'Jun', grade: 88, attendance: 96 },
    ];

    const subjectPerformanceData = [
        { subject: 'Mathematics', score: 92 },
        { subject: 'Physics', score: 78 },
        { subject: 'History', score: 88 },
        { subject: 'Literature', score: 95 },
        { subject: 'Chemistry', score: 85 },
    ];

    const behaviorData = [
        { week: 'Week 1', positive: 95, negative: 5 },
        { week: 'Week 2', positive: 92, negative: 8 },
        { week: 'Week 3', positive: 97, negative: 3 },
        { week: 'Week 4', positive: 94, negative: 6 },
        { week: 'Week 5', positive: 98, negative: 2 },
        { week: 'Week 6', positive: 96, negative: 4 },
    ];

    const focusData = [
        { day: 'Mon', focus: 75 },
        { day: 'Tue', focus: 80 },
        { day: 'Wed', focus: 82 },
        { day: 'Thu', focus: 85 },
        { day: 'Fri', focus: 88 },
        { day: 'Sat', focus: 82 },
        { day: 'Sun', focus: 77 },
    ];

    const COLORS = ['#4f46e5', '#f59e0b', '#10b981', '#8b5cf6', '#ec4899'];

    const [analyticsData] = useState({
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
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Child's Analytics</h2>
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 text-sm font-medium">
                    Export Report
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                    <h3 className="font-bold text-gray-800 mb-6">Academic Progress</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart
                                data={academicProgressData}
                                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis domain={[70, 100]} />
                                <Tooltip />
                                <Legend />
                                <Line type="monotone" dataKey="grade" name="Grade %" stroke="#4f46e5" activeDot={{ r: 8 }} />
                                <Line type="monotone" dataKey="attendance" name="Attendance %" stroke="#10b981" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                    <h3 className="font-bold text-gray-800 mb-6">Subject Performance</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={subjectPerformanceData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="score"
                                    label={({ subject, percent }) => `${subject}: ${(percent * 100).toFixed(0)}%`}
                                >
                                    {subjectPerformanceData.map((entry, index) => (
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

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                    <h3 className="font-bold text-gray-800 mb-6">Behavior Analysis</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart
                                data={behaviorData}
                                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="week" />
                                <YAxis domain={[0, 100]} />
                                <Tooltip />
                                <Legend />
                                <Area type="monotone" dataKey="positive" name="Positive Behavior %" stackId="1" stroke="#10b981" fill="#a7f3d0" />
                                <Area type="monotone" dataKey="negative" name="Negative Behavior %" stackId="1" stroke="#ef4444" fill="#fecaca" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                    <h3 className="font-bold text-gray-800 mb-6">Focus Development</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={focusData}
                                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="day" />
                                <YAxis domain={[0, 100]} />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="focus" name="Focus Score %" fill="#4f46e5" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                <h3 className="font-bold text-gray-800 mb-6">Overall Academic Progress</h3>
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
                                strokeDashoffset={251.2 - (251.2 * analyticsData.overall) / 100}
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
                                {analyticsData.overall}%
                            </text>
                        </svg>
                    </div>
                </div>
                <div className="text-center">
                    <p className="text-gray-600">Keep up the great work, Alex!</p>
                </div>
            </div>
        </div>
    );
};

export default Analytics;