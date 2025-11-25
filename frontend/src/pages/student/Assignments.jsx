import { useState, useEffect } from 'react';
import { FileText, Calendar, Clock, CheckCircle, AlertCircle, Upload, Download } from 'lucide-react';
import './Assignments.css';

const Assignments = () => {
    const [assignments, setAssignments] = useState([]);
    const [filter, setFilter] = useState('all');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            setAssignments([
                {
                    id: 1,
                    title: 'Algebra Problem Set 5',
                    subject: 'Mathematics',
                    dueDate: '2025-11-26',
                    status: 'pending',
                    points: 100,
                    description: 'Complete problems 1-20 from Chapter 5',
                    submitted: false,
                    grade: null
                },
                {
                    id: 2,
                    title: 'World War II Essay',
                    subject: 'History',
                    dueDate: '2025-11-28',
                    status: 'pending',
                    points: 150,
                    description: 'Write a 1000-word essay on the causes of WWII',
                    submitted: false,
                    grade: null
                },
                {
                    id: 3,
                    title: 'Chemistry Lab Report',
                    subject: 'Chemistry',
                    dueDate: '2025-11-25',
                    status: 'overdue',
                    points: 120,
                    description: 'Submit lab report for Experiment 3',
                    submitted: false,
                    grade: null
                },
                {
                    id: 4,
                    title: 'Shakespeare Analysis',
                    subject: 'Literature',
                    dueDate: '2025-11-20',
                    status: 'graded',
                    points: 100,
                    description: 'Analyze Sonnet 18',
                    submitted: true,
                    grade: 95
                },
                {
                    id: 5,
                    title: 'Geometry Quiz',
                    subject: 'Mathematics',
                    dueDate: '2025-11-22',
                    status: 'graded',
                    points: 50,
                    description: 'Online quiz on triangles and angles',
                    submitted: true,
                    grade: 88
                }
            ]);
            setLoading(false);
        }, 500);
    }, []);

    const filteredAssignments = assignments.filter(assignment => {
        if (filter === 'all') return true;
        return assignment.status === filter;
    });

    const getStatusBadge = (status) => {
        const badges = {
            pending: { text: 'Pending', class: 'badge-pending', icon: <Clock size={14} /> },
            overdue: { text: 'Overdue', class: 'badge-overdue', icon: <AlertCircle size={14} /> },
            graded: { text: 'Graded', class: 'badge-graded', icon: <CheckCircle size={14} /> }
        };
        return badges[status] || badges.pending;
    };

    const getDaysUntilDue = (dueDate) => {
        const today = new Date();
        const due = new Date(dueDate);
        const diffTime = due - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays < 0) return `${Math.abs(diffDays)} days overdue`;
        if (diffDays === 0) return 'Due today';
        if (diffDays === 1) return 'Due tomorrow';
        return `Due in ${diffDays} days`;
    };

    const handleSubmit = (assignmentId) => {
        console.log('Submitting assignment:', assignmentId);
        // Implement submission logic
    };

    if (loading) {
        return (
            <div className="assignments-page">
                <div className="loading-state">
                    <div className="spinner"></div>
                    <p>Loading assignments...</p>
                </div>
            </div>
        );
    }

    const stats = {
        total: assignments.length,
        pending: assignments.filter(a => a.status === 'pending').length,
        overdue: assignments.filter(a => a.status === 'overdue').length,
        graded: assignments.filter(a => a.status === 'graded').length
    };

    return (
        <div className="assignments-page">
            <div className="assignments-header">
                <div className="header-content">
                    <h1><FileText /> My Assignments</h1>
                    <p>Manage and submit your assignments</p>
                </div>

                <div className="header-stats">
                    <div className="stat-box">
                        <span className="stat-number">{stats.pending}</span>
                        <span className="stat-label">Pending</span>
                    </div>
                    <div className="stat-box overdue">
                        <span className="stat-number">{stats.overdue}</span>
                        <span className="stat-label">Overdue</span>
                    </div>
                    <div className="stat-box graded">
                        <span className="stat-number">{stats.graded}</span>
                        <span className="stat-label">Graded</span>
                    </div>
                </div>
            </div>

            <div className="filter-tabs">
                <button
                    className={filter === 'all' ? 'active' : ''}
                    onClick={() => setFilter('all')}
                >
                    All ({stats.total})
                </button>
                <button
                    className={filter === 'pending' ? 'active' : ''}
                    onClick={() => setFilter('pending')}
                >
                    Pending ({stats.pending})
                </button>
                <button
                    className={filter === 'overdue' ? 'active' : ''}
                    onClick={() => setFilter('overdue')}
                >
                    Overdue ({stats.overdue})
                </button>
                <button
                    className={filter === 'graded' ? 'active' : ''}
                    onClick={() => setFilter('graded')}
                >
                    Graded ({stats.graded})
                </button>
            </div>

            <div className="assignments-list">
                {filteredAssignments.map(assignment => {
                    const badge = getStatusBadge(assignment.status);

                    return (
                        <div key={assignment.id} className={`assignment-card ${assignment.status}`}>
                            <div className="assignment-header">
                                <div className="assignment-title-section">
                                    <h3>{assignment.title}</h3>
                                    <span className="subject-tag">{assignment.subject}</span>
                                </div>
                                <div className={`status-badge ${badge.class}`}>
                                    {badge.icon}
                                    {badge.text}
                                </div>
                            </div>

                            <p className="assignment-description">{assignment.description}</p>

                            <div className="assignment-meta">
                                <div className="meta-item">
                                    <Calendar size={16} />
                                    <span>{getDaysUntilDue(assignment.dueDate)}</span>
                                </div>
                                <div className="meta-item">
                                    <FileText size={16} />
                                    <span>{assignment.points} points</span>
                                </div>
                            </div>

                            <div className="assignment-actions">
                                {assignment.status === 'graded' ? (
                                    <div className="grade-display">
                                        <span className="grade-label">Your Grade:</span>
                                        <span className="grade-value">{assignment.grade}/{assignment.points}</span>
                                        <span className="grade-percentage">({Math.round((assignment.grade / assignment.points) * 100)}%)</span>
                                    </div>
                                ) : (
                                    <>
                                        <button className="btn-secondary">
                                            <Download size={18} />
                                            Download Instructions
                                        </button>
                                        <button
                                            className="btn-primary"
                                            onClick={() => handleSubmit(assignment.id)}
                                        >
                                            <Upload size={18} />
                                            {assignment.submitted ? 'Resubmit' : 'Submit Assignment'}
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {filteredAssignments.length === 0 && (
                <div className="empty-state">
                    <FileText size={64} />
                    <h3>No assignments found</h3>
                    <p>You're all caught up!</p>
                </div>
            )}
        </div>
    );
};

export default Assignments;
