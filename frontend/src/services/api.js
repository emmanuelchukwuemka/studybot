import axios from 'axios';

const api = axios.create({
    baseURL: 'http://127.0.0.1:5000/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Auth endpoints
export const authAPI = {
    login: (data) => api.post('/auth/login', data),
    register: (data) => api.post('/auth/register', data),
};

// Lesson endpoints
export const lessonsAPI = {
    getLessons: (params) => api.get('/lessons', { params }),
    getLesson: (id) => api.get(`/lessons/${id}`),
    createLesson: (data) => api.post('/lessons', data),
    updateLessonProgress: (lessonId, data) => api.post(`/lessons/${lessonId}/progress`, data),
    getLessonProgress: (lessonId, userId) => api.get(`/lessons/${lessonId}/progress/${userId}`),
};

// Assignment endpoints
export const assignmentsAPI = {
    getAssignments: (params) => api.get('/assignments', { params }),
    getAssignment: (id) => api.get(`/assignments/${id}`),
    createAssignment: (data) => api.post('/assignments', data),
    submitAssignment: (assignmentId, data) => api.post(`/assignments/${assignmentId}/submit`, data),
    getSubmissions: (assignmentId) => api.get(`/assignments/${assignmentId}/submissions`),
    gradeSubmission: (assignmentId, data) => api.post(`/assignments/${assignmentId}/grade`, data),
};

// Behavior endpoints
export const behaviorAPI = {
    createBehaviorEvent: (data) => api.post('/behavior/events', data),
    getBehaviorEvents: (params) => api.get('/behavior/events', { params }),
    createFocusSession: (data) => api.post('/behavior/focus', data),
    getUserFocusSessions: (userId, params) => api.get(`/behavior/focus/user/${userId}`, { params }),
    getBehaviorAnalytics: (userId) => api.get(`/behavior/analytics/user/${userId}`),
};

export default api;