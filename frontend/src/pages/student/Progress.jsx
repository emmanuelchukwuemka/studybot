import { useState, useEffect } from 'react';
import { Book, FileText, BarChart2, Target, Award, Eye, TrendingUp } from 'lucide-react';
// Add recharts imports
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';

const ProgressPage = () => {
    // Sample data for charts
    const overallProgressData = [
        { subject: 'Mathematics', score: 92, target: 95 },
        { subject: 'Physics', score: 78, target: 85 },
        { subject: 'History', score: 88, target: 90 },
        { subject: 'Literature', score: 95, target: 92 },
        { subject: 'Chemistry', score: 85, target: 88 },
    ];

    const weeklyProgressData = [
        { week: 'Week 1', progress: 75 },
        { week: 'Week 2', progress: 80 },
        { week: 'Week 3', progress: 82 },
        { week: 'Week 4', progress: 85 },
        { week: 'Week 5', progress: 88 },
        { week: 'Week 6', progress: 87 },
        { week: 'Week 7', progress: 92 },
    ];

    const skillData = [
        { skill: 'Problem Solving', level: 85 },
        { skill: 'Critical Thinking', level: 78 },
        { skill: 'Creativity', level: 92 },
        { skill: 'Communication', level: 88 },
        { skill: 'Collaboration', level: 80 },
    ];

    const COLORS = ['#4f46e5', '#f59e0b', '#10b981', '#8b5cf6', '#ec4899'];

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
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">My Progress</h2>
                <button className="btn btn-primary">Export Report</button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                        <h3 className="font-bold text-gray-800 mb-6">Subject Performance</h3>
                        <div className="h-80">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    data={overallProgressData}
                                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="subject" />
                                    <YAxis domain={[0, 100]} />
                                    <Tooltip />
                                    <Legend />
                                    <Bar dataKey="score" name="Current Score" fill="#4f46e5" />
                                    <Bar dataKey="target" name="Target Score" fill="#8b5cf6" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                    <h3 className="font-bold text-gray-800 mb-6">Skills Development</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillData}>
                                <PolarGrid />
                                <PolarAngleAxis dataKey="skill" />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                                <Radar
                                    name="Skill Level"
                                    dataKey="level"
                                    stroke="#4f46e5"
                                    fill="#c7d2fe"
                                    fillOpacity={0.6}
                                />
                                <Tooltip />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                    <h3 className="font-bold text-gray-800 mb-6">Weekly Progress</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={weeklyProgressData}
                                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="week" />
                                <YAxis domain={[0, 100]} />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="progress" name="Weekly Progress %" fill="#4f46e5" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="lg:col-span-2">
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
            </div>

            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                <h3 className="font-bold text-gray-800 mb-6">Progress by Subject</h3>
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

            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                <h3 className="font-bold text-gray-800 mb-6">Recent Activity</h3>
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

export default ProgressPage;