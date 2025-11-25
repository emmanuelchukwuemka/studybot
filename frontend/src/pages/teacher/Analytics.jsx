import { useState } from 'react';
import { BarChart2, Users, FileText, TrendingUp, Award } from 'lucide-react';
// Add recharts imports
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';

const AnalyticsPage = () => {
    // Sample data for charts
    const classPerformanceData = [
        { month: 'Jan', average: 82, participation: 75 },
        { month: 'Feb', average: 85, participation: 78 },
        { month: 'Mar', average: 87, participation: 82 },
        { month: 'Apr', average: 89, participation: 85 },
        { month: 'May', average: 91, participation: 88 },
        { month: 'Jun', average: 88, participation: 86 },
    ];

    const subjectDistributionData = [
        { subject: 'Mathematics', students: 30 },
        { subject: 'Physics', students: 25 },
        { subject: 'History', students: 28 },
        { subject: 'Literature', students: 27 },
        { subject: 'Chemistry', students: 22 },
    ];

    const gradeDistributionData = [
        { grade: 'A', students: 15 },
        { grade: 'B', students: 25 },
        { grade: 'C', students: 30 },
        { grade: 'D', students: 18 },
        { grade: 'F', students: 5 },
    ];

    const assignmentCompletionData = [
        { week: 'Week 1', completed: 95, pending: 5 },
        { week: 'Week 2', completed: 92, pending: 8 },
        { week: 'Week 3', completed: 97, pending: 3 },
        { week: 'Week 4', completed: 94, pending: 6 },
        { week: 'Week 5', completed: 98, pending: 2 },
        { week: 'Week 6', completed: 96, pending: 4 },
    ];

    const COLORS = ['#4f46e5', '#f59e0b', '#10b981', '#8b5cf6', '#ec4899'];
    const GRADE_COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#f97316', '#ef4444'];

    const [analyticsData] = useState({
        stats: [
            { title: "Avg. Class Grade", value: "87%", change: "+5% from last month", color: "green" },
            { title: "Assignment Completion", value: "94%", change: "+2% from last month", color: "blue" },
            { title: "Student Participation", value: "82%", change: "+3% from last month", color: "indigo" },
            { title: "On-time Submissions", value: "89%", change: "+1% from last month", color: "purple" }
        ]
    });

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Class Analytics</h2>
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 text-sm font-medium">
                    Export Report
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {analyticsData.stats.map((stat, index) => (
                    <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                        <h3 className="font-medium text-gray-600 mb-1">{stat.title}</h3>
                        <div className={`text-2xl font-bold text-${stat.color}-600 mb-1`}>{stat.value}</div>
                        <div className="text-sm text-gray-500">{stat.change}</div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                    <h3 className="font-bold text-gray-800 mb-6">Class Performance Trend</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart
                                data={classPerformanceData}
                                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis domain={[70, 100]} />
                                <Tooltip />
                                <Legend />
                                <Line type="monotone" dataKey="average" name="Class Average" stroke="#4f46e5" activeDot={{ r: 8 }} />
                                <Line type="monotone" dataKey="participation" name="Participation %" stroke="#10b981" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                    <h3 className="font-bold text-gray-800 mb-6">Subject Distribution</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={subjectDistributionData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="students"
                                    label={({ subject, percent }) => `${subject}: ${(percent * 100).toFixed(0)}%`}
                                >
                                    {subjectDistributionData.map((entry, index) => (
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
                    <h3 className="font-bold text-gray-800 mb-6">Grade Distribution</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={gradeDistributionData}
                                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="grade" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="students" name="Number of Students" fill="#4f46e5">
                                    {gradeDistributionData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={GRADE_COLORS[index % GRADE_COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                    <h3 className="font-bold text-gray-800 mb-6">Assignment Completion</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart
                                data={assignmentCompletionData}
                                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="week" />
                                <YAxis domain={[0, 100]} />
                                <Tooltip />
                                <Legend />
                                <Area type="monotone" dataKey="completed" name="Completed %" stackId="1" stroke="#10b981" fill="#a7f3d0" />
                                <Area type="monotone" dataKey="pending" name="Pending %" stackId="1" stroke="#f59e0b" fill="#fde68a" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AnalyticsPage;