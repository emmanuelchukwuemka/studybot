import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Sparkles, Lightbulb, BookOpen, Calculator, MessageSquare, Clock, Plus, ChevronRight, Box } from 'lucide-react';
import api from '../../services/api';
import ThreeDVisualizer from '../../components/ThreeDVisualizer';

const AITutor = () => {
    const [messages, setMessages] = useState([
        {
            id: 1,
            sender: 'ai',
            text: 'Hello! I\'m your AI Tutor powered by advanced learning algorithms. How can I help you excel in your studies today?',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [showVisualizer, setShowVisualizer] = useState(false);
    const messagesEndRef = useRef(null);

    const conversationTopics = [
        { id: 1, title: "Math - Algebra", time: "2h ago", active: true },
        { id: 2, title: "Physics - Motion", time: "Yesterday" },
        { id: 3, title: "Chemistry Basics", time: "2 days ago" }
    ];

    const quickActions = [
        { icon: <BookOpen size={20} />, title: "Explain Topic", color: "from-blue-500 via-blue-600 to-cyan-600", shadow: "shadow-blue-500/50" },
        { icon: <Calculator size={20} />, title: "Solve Problem", color: "from-purple-500 via-purple-600 to-pink-600", shadow: "shadow-purple-500/50" },
        { icon: <Box size={20} />, title: "3D Models", color: "from-rose-500 via-pink-600 to-rose-600", shadow: "shadow-rose-500/50", action: () => setShowVisualizer(true) },
        { icon: <Sparkles size={20} />, title: "Quiz Me", color: "from-emerald-500 via-teal-500 to-teal-600", shadow: "shadow-emerald-500/50" }
    ];

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (e, questionText = null) => {
        if (e) e.preventDefault();
        const messageText = questionText || input;
        if (!messageText.trim()) return;

        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const userMessage = { id: Date.now(), sender: 'user', text: messageText, timestamp };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setLoading(true);

        try {
            const response = await api.post('/ai/ask', { question: messageText });
            const aiMessage = {
                id: Date.now() + 1,
                sender: 'ai',
                text: response.data.answer,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, aiMessage]);
        } catch (error) {
            console.error("AI Error:", error);
            const errorMessage = {
                id: Date.now() + 1,
                sender: 'ai',
                text: "I'm sorry, I'm having trouble connecting right now. Please try again later.",
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setLoading(false);
        }
    };

    const handleQuickAction = (action) => {
        if (action.action) {
            action.action();
        } else {
            handleSend(null, action.title);
        }
    };

    return (
        <div className="h-full grid grid-cols-12 gap-0 bg-gradient-to-br from-slate-100 via-gray-50 to-indigo-50 relative overflow-hidden">
            {/* Left Sidebar - Conversation History */}
            <div className="col-span-12 lg:col-span-3 bg-white/80 backdrop-blur-xl border-r-2 border-gray-200/50 flex flex-col shadow-xl">
                <div className="p-5 border-b-2 border-gray-200/50 bg-gradient-to-br from-white to-gray-50">
                    <button className="group w-full flex items-center justify-center gap-3 px-5 py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 text-white rounded-2xl hover:from-indigo-700 hover:via-purple-700 hover:to-indigo-800 transition-all duration-300 shadow-lg shadow-indigo-500/40 hover:shadow-2xl hover:shadow-indigo-600/60 hover:scale-[1.02] active:scale-[0.98] border border-indigo-400/20">
                        <Plus size={22} className="group-hover:rotate-90 transition-transform duration-300" />
                        <span className="font-bold text-base">New Chat</span>
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4">
                    <h3 className="text-xs font-bold text-gray-600 uppercase tracking-widest px-3 mb-4 flex items-center gap-2">
                        <MessageSquare size={14} />
                        Recent Conversations
                    </h3>
                    <div className="space-y-2">
                        {conversationTopics.map((topic, idx) => (
                            <button
                                key={topic.id}
                                className={`group w-full text-left px-4 py-3.5 rounded-xl transition-all duration-300 transform hover:translate-x-1 ${topic.active
                                        ? 'bg-gradient-to-r from-indigo-100 via-purple-50 to-indigo-50 border-2 border-indigo-300 shadow-lg shadow-indigo-200/50'
                                        : 'bg-white/60 border-2 border-gray-200/50 hover:border-indigo-200 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 hover:shadow-md'
                                    }`}
                                style={{ animationDelay: `${idx * 100}ms` }}
                            >
                                <div className="flex items-start gap-3">
                                    <MessageSquare
                                        size={18}
                                        className={`mt-0.5 transition-all duration-300 ${topic.active ? 'text-indigo-600' : 'text-gray-400 group-hover:text-indigo-500'
                                            }`}
                                    />
                                    <div className="flex-1 min-w-0">
                                        <p className={`text-sm font-semibold truncate transition-colors ${topic.active ? 'text-indigo-900' : 'text-gray-700 group-hover:text-indigo-800'
                                            }`}>
                                            {topic.title}
                                        </p>
                                        <p className="text-xs text-gray-500 flex items-center gap-1.5 mt-1.5">
                                            <Clock size={11} />
                                            {topic.time}
                                        </p>
                                    </div>
                                    <ChevronRight
                                        size={16}
                                        className={`transition-all duration-300 ${topic.active ? 'text-indigo-600 opacity-100' : 'text-gray-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1'
                                            }`}
                                    />
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Chat Area */}
            <div className="col-span-12 lg:col-span-6 flex flex-col bg-white/50 backdrop-blur-sm relative">
                {/* Header */}
                <div className="relative bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 text-white px-6 py-5 shadow-2xl border-b-4 border-indigo-800/30 z-10">
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 backdrop-blur-sm"></div>
                    <div className="relative flex items-center gap-4">
                        <div className="w-12 h-12 bg-white/30 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-xl border-2 border-white/40 animate-pulse">
                            <Bot size={24} className="text-white drop-shadow-lg" />
                        </div>
                        <div className="flex-1">
                            <h1 className="text-xl font-extrabold flex items-center gap-2 drop-shadow-lg">
                                AI Tutor
                                <Sparkles size={18} className="text-yellow-300 animate-pulse drop-shadow-lg" />
                            </h1>
                            <div className="flex items-center gap-2 text-xs text-indigo-100 font-medium">
                                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50"></div>
                                Online & Ready
                            </div>
                        </div>
                        <button
                            onClick={() => setShowVisualizer(!showVisualizer)}
                            className={`p-2.5 rounded-xl transition-all border-2 ${showVisualizer
                                    ? 'bg-white text-indigo-600 border-white shadow-lg'
                                    : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
                                }`}
                            title="Toggle 3D Visualizer"
                        >
                            <Box size={20} />
                        </button>
                    </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5" style={{ scrollBehavior: 'smooth' }}>
                    {messages.map((msg, index) => (
                        <div
                            key={msg.id}
                            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-slide-in-up`}
                            style={{ animationDelay: `${index * 80}ms` }}
                        >
                            <div className={`flex items-end gap-3 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow-xl border-2 transition-all duration-300 hover:scale-110 ${msg.sender === 'user'
                                        ? 'bg-gradient-to-br from-indigo-500 via-purple-600 to-indigo-700 border-indigo-300/50 shadow-indigo-500/50'
                                        : 'bg-gradient-to-br from-emerald-400 via-teal-500 to-emerald-600 border-emerald-300/50 shadow-emerald-500/50'
                                    }`}>
                                    {msg.sender === 'user' ? <User size={18} className="text-white drop-shadow" /> : <Bot size={18} className="text-white drop-shadow" />}
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <div className={`px-5 py-3.5 rounded-2xl shadow-lg border-2 transition-all duration-300 hover:shadow-xl ${msg.sender === 'user'
                                            ? 'bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-700 text-white rounded-br-sm border-indigo-400/30 shadow-indigo-500/30'
                                            : 'bg-white/90 backdrop-blur-sm border-gray-200/80 text-gray-800 rounded-bl-sm shadow-gray-300/40 hover:bg-white'
                                        }`}>
                                        <p className="text-sm leading-relaxed whitespace-pre-wrap font-medium">{msg.text}</p>
                                    </div>
                                    <span className={`text-xs text-gray-500 px-2 font-medium ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                                        {msg.timestamp}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}

                    {loading && (
                        <div className="flex justify-start animate-slide-in-up">
                            <div className="flex items-end gap-3">
                                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-emerald-400 via-teal-500 to-emerald-600 shadow-xl border-2 border-emerald-300/50 shadow-emerald-500/50 animate-pulse">
                                    <Bot size={18} className="text-white drop-shadow" />
                                </div>
                                <div className="bg-white/90 backdrop-blur-sm border-2 border-gray-200/80 px-6 py-4 rounded-2xl rounded-bl-sm shadow-lg shadow-gray-300/40">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2.5 h-2.5 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full animate-bounce shadow-lg shadow-emerald-400/50" style={{ animationDelay: '0ms' }}></div>
                                        <div className="w-2.5 h-2.5 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full animate-bounce shadow-lg shadow-emerald-400/50" style={{ animationDelay: '150ms' }}></div>
                                        <div className="w-2.5 h-2.5 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full animate-bounce shadow-lg shadow-emerald-400/50" style={{ animationDelay: '300ms' }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="px-6 pb-6 pt-5 bg-gradient-to-br from-white to-gray-50 border-t-2 border-gray-200/50 shadow-2xl z-10">
                    <form onSubmit={handleSend} className="flex gap-3">
                        <div className="flex-1 relative group">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask me anything about your studies..."
                                className="w-full px-5 py-4 bg-white border-2 border-gray-300/50 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all duration-300 text-sm placeholder:text-gray-400 shadow-lg hover:shadow-xl hover:border-indigo-300 font-medium"
                                disabled={loading}
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading || !input.trim()}
                            className="group px-6 py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 text-white rounded-2xl hover:from-indigo-700 hover:via-purple-700 hover:to-indigo-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center gap-2 font-bold shadow-xl shadow-indigo-500/40 hover:shadow-2xl hover:shadow-indigo-600/60 hover:scale-105 active:scale-95 border-2 border-indigo-400/30"
                        >
                            <Send size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
                        </button>
                    </form>
                </div>

                {/* 3D Visualizer Overlay */}
                <ThreeDVisualizer isOpen={showVisualizer} onClose={() => setShowVisualizer(false)} />
            </div>

            {/* Right Sidebar - Quick Actions */}
            <div className="col-span-12 lg:col-span-3 bg-white/80 backdrop-blur-xl border-l-2 border-gray-200/50 p-5 flex flex-col gap-6 shadow-xl">
                <div>
                    <h3 className="text-sm font-bold text-gray-700 mb-4 flex items-center gap-2">
                        <Sparkles size={16} className="text-indigo-600" />
                        Quick Actions
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                        {quickActions.map((action, idx) => (
                            <button
                                key={idx}
                                onClick={() => handleQuickAction(action)}
                                className={`group relative flex flex-col items-center justify-center p-5 bg-gradient-to-br ${action.color} rounded-2xl text-white shadow-xl ${action.shadow} hover:shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 border-2 border-white/20 overflow-hidden`}
                                style={{ animationDelay: `${idx * 100}ms` }}
                            >
                                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-all duration-300"></div>
                                <div className="relative mb-2 group-hover:scale-110 transition-transform duration-300 drop-shadow-lg">
                                    {action.icon}
                                </div>
                                <span className="relative text-xs font-bold text-center drop-shadow-md">{action.title}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex-1 bg-gradient-to-br from-indigo-100 via-purple-50 to-indigo-50 rounded-2xl p-5 border-2 border-indigo-200/50 shadow-xl">
                    <h3 className="text-sm font-bold text-gray-700 mb-4 flex items-center gap-2">
                        <BookOpen size={16} className="text-indigo-600" />
                        Study Resources
                    </h3>
                    <div className="space-y-3">
                        {['Math Formulas', 'Practice Tests', 'Study Guides'].map((resource, idx) => (
                            <div
                                key={idx}
                                className="group bg-white rounded-xl p-4 border-2 border-gray-200/50 hover:border-indigo-300 transition-all duration-300 cursor-pointer shadow-md hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
                                style={{ animationDelay: `${idx * 100}ms` }}
                            >
                                <p className="text-sm font-bold text-gray-800 group-hover:text-indigo-700 transition-colors flex items-center justify-between">
                                    {resource}
                                    <ChevronRight size={16} className="text-gray-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all duration-300" />
                                </p>
                                <p className="text-xs text-gray-500 mt-1.5 font-medium">
                                    {idx === 0 ? 'Quick reference' : idx === 1 ? 'Test your knowledge' : 'Comprehensive notes'}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AITutor;
