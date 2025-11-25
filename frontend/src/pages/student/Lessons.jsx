import { useState, useEffect } from 'react';
import { BookOpen, Clock, Star, Play, Download, Filter, Search } from 'lucide-react';
import './Lessons.css';

const Lessons = () => {
    const [lessons, setLessons] = useState([]);
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate fetching lessons
        setTimeout(() => {
            setLessons([
                {
                    id: 1,
                    title: 'Introduction to Algebra',
                    subject: 'Mathematics',
                    duration: '45 min',
                    progress: 75,
                    difficulty: 'Intermediate',
                    rating: 4.8,
                    thumbnail: '🔢',
                    isDownloaded: true,
                    instructor: 'Dr. Smith'
                },
                {
                    id: 2,
                    title: 'World War II History',
                    subject: 'History',
                    duration: '60 min',
                    progress: 30,
                    difficulty: 'Beginner',
                    rating: 4.9,
                    thumbnail: '🌍',
                    isDownloaded: false,
                    instructor: 'Prof. Johnson'
                },
                {
                    id: 3,
                    title: 'Chemical Reactions',
                    subject: 'Chemistry',
                    duration: '50 min',
                    progress: 0,
                    difficulty: 'Advanced',
                    rating: 4.7,
                    thumbnail: '⚗️',
                    isDownloaded: false,
                    instructor: 'Dr. Williams'
                },
                {
                    id: 4,
                    title: 'Shakespeare\'s Sonnets',
                    subject: 'Literature',
                    duration: '40 min',
                    progress: 100,
                    difficulty: 'Intermediate',
                    rating: 4.6,
                    thumbnail: '📚',
                    isDownloaded: true,
                    instructor: 'Ms. Davis'
                }
            ]);
            setLoading(false);
        }, 500);
    }, []);

    const filteredLessons = lessons.filter(lesson => {
        const matchesFilter = filter === 'all' ||
            (filter === 'in-progress' && lesson.progress > 0 && lesson.progress < 100) ||
            (filter === 'completed' && lesson.progress === 100) ||
            (filter === 'not-started' && lesson.progress === 0);

        const matchesSearch = lesson.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            lesson.subject.toLowerCase().includes(searchTerm.toLowerCase());

        return matchesFilter && matchesSearch;
    });

    const handleStartLesson = (lessonId) => {
        console.log('Starting lesson:', lessonId);
        // Navigate to lesson player
    };

    const handleDownload = (lessonId) => {
        console.log('Downloading lesson:', lessonId);
        // Implement download functionality
    };

    if (loading) {
        return (
            <div className="lessons-page">
                <div className="loading-state">
                    <div className="spinner"></div>
                    <p>Loading lessons...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="lessons-page">
            <div className="lessons-header">
                <div className="header-content">
                    <h1><BookOpen /> My Lessons</h1>
                    <p>Continue your learning journey</p>
                </div>

                <div className="header-stats">
                    <div className="stat-card">
                        <span className="stat-value">{lessons.length}</span>
                        <span className="stat-label">Total Lessons</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-value">{lessons.filter(l => l.progress === 100).length}</span>
                        <span className="stat-label">Completed</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-value">{lessons.filter(l => l.progress > 0 && l.progress < 100).length}</span>
                        <span className="stat-label">In Progress</span>
                    </div>
                </div>
            </div>

            <div className="lessons-controls">
                <div className="search-bar">
                    <Search />
                    <input
                        type="text"
                        placeholder="Search lessons..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="filter-buttons">
                    <button
                        className={filter === 'all' ? 'active' : ''}
                        onClick={() => setFilter('all')}
                    >
                        All
                    </button>
                    <button
                        className={filter === 'in-progress' ? 'active' : ''}
                        onClick={() => setFilter('in-progress')}
                    >
                        In Progress
                    </button>
                    <button
                        className={filter === 'completed' ? 'active' : ''}
                        onClick={() => setFilter('completed')}
                    >
                        Completed
                    </button>
                    <button
                        className={filter === 'not-started' ? 'active' : ''}
                        onClick={() => setFilter('not-started')}
                    >
                        Not Started
                    </button>
                </div>
            </div>

            <div className="lessons-grid">
                {filteredLessons.map(lesson => (
                    <div key={lesson.id} className="lesson-card">
                        <div className="lesson-thumbnail">
                            <span className="thumbnail-icon">{lesson.thumbnail}</span>
                            {lesson.isDownloaded && (
                                <span className="download-badge">
                                    <Download size={14} /> Offline
                                </span>
                            )}
                        </div>

                        <div className="lesson-content">
                            <div className="lesson-header">
                                <h3>{lesson.title}</h3>
                                <span className={`difficulty-badge ${lesson.difficulty.toLowerCase()}`}>
                                    {lesson.difficulty}
                                </span>
                            </div>

                            <div className="lesson-meta">
                                <span className="subject">{lesson.subject}</span>
                                <span className="instructor">by {lesson.instructor}</span>
                            </div>

                            <div className="lesson-info">
                                <div className="info-item">
                                    <Clock size={16} />
                                    <span>{lesson.duration}</span>
                                </div>
                                <div className="info-item">
                                    <Star size={16} />
                                    <span>{lesson.rating}</span>
                                </div>
                            </div>

                            <div className="progress-section">
                                <div className="progress-bar">
                                    <div
                                        className="progress-fill"
                                        style={{ width: `${lesson.progress}%` }}
                                    ></div>
                                </div>
                                <span className="progress-text">{lesson.progress}% Complete</span>
                            </div>

                            <div className="lesson-actions">
                                <button
                                    className="btn-primary"
                                    onClick={() => handleStartLesson(lesson.id)}
                                >
                                    <Play size={18} />
                                    {lesson.progress === 0 ? 'Start' : lesson.progress === 100 ? 'Review' : 'Continue'}
                                </button>
                                {!lesson.isDownloaded && (
                                    <button
                                        className="btn-secondary"
                                        onClick={() => handleDownload(lesson.id)}
                                    >
                                        <Download size={18} />
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredLessons.length === 0 && (
                <div className="empty-state">
                    <BookOpen size={64} />
                    <h3>No lessons found</h3>
                    <p>Try adjusting your filters or search term</p>
                </div>
            )}
        </div>
    );
};

export default Lessons;
