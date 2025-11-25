import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import {
    ArrowRight,
    BookOpen,
    Shield,
    Users,
    Zap,
    CheckCircle,
    Play,
    FileText,
    BarChart2,
    Globe,
    CreditCard,
    Award
} from 'lucide-react';
import { useState, useEffect } from 'react';

const LandingPage = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <div className="min-h-screen">
            {/* Navbar */}
            <nav className={`glass fixed w-full z-50 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
                <div className="container flex justify-between items-center py-4">
                    <div className="text-2xl font-bold gradient-text animate-fade-in">
                        StudyBolt
                    </div>
                    <div className="flex gap-4 items-center">
                        <Link to="/login" className="font-medium hover:text-primary transition-colors duration-300">Log In</Link>
                        <Link to="/register" className="btn btn-primary animate-pulse-slow">Get Started</Link>
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <section className={`pt-40 pb-20 px-6 max-w-6xl mx-auto transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center text-left">
                    <div>
                        <div className="inline-block px-5 py-3 rounded-full bg-white shadow-md mb-6 text-base font-semibold text-primary border border-slate-200 transition-all duration-700">
                            ✨ The Future of Education is Here
                        </div>
                        <h1 className="text-6xl md:text-7xl font-extrabold mb-8 leading-tight tracking-tight gradient-text">
                            The World's First <br />
                            Education Operating System
                        </h1>
                        <p className="text-2xl text-muted max-w-xl leading-relaxed mb-12">
                            A complete ecosystem for students, teachers, schools, and parents. <br />
                            Powered by AI, built for the future. Experience learning like never before.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-8">
                            <Link to="/register" className="btn btn-primary text-lg px-8 py-4 shadow-xl hover:shadow-2xl transition-all duration-300">
                                Start Free Trial <ArrowRight className="inline ml-2" size={20} />
                            </Link>
                            <Link to="/demo" className="btn btn-outline text-lg px-8 py-4 hover:border-primary hover:text-primary transition-all duration-300">
                                Watch Demo
                            </Link>
                        </div>
                    </div>
                    <div className="hidden md:block">
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 blur-3xl rounded-full"></div>
                            <div className="relative bg-white rounded-3xl p-8 shadow-2xl border border-slate-100">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-gradient-to-br from-primary to-accent p-6 rounded-2xl text-white">
                                        <Award size={32} className="mb-2" />
                                        <div className="text-2xl font-bold">98%</div>
                                        <div className="text-sm opacity-90">Success Rate</div>
                                    </div>
                                    <div className="bg-gradient-to-br from-success to-secondary p-6 rounded-2xl text-white">
                                        <Globe size={32} className="mb-2" />
                                        <div className="text-2xl font-bold">150K+</div>
                                        <div className="text-sm opacity-90">Students</div>
                                    </div>
                                    <div className="bg-gradient-to-br from-warning to-primary p-6 rounded-2xl text-white">
                                        <BookOpen size={32} className="mb-2" />
                                        <div className="text-2xl font-bold">500+</div>
                                        <div className="text-sm opacity-90">Schools</div>
                                    </div>
                                    <div className="bg-gradient-to-br from-accent to-success p-6 rounded-2xl text-white">
                                        <CreditCard size={32} className="mb-2" />
                                        <div className="text-2xl font-bold">4.9/5</div>
                                        <div className="text-sm opacity-90">Rating</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4 animate-slide-in-left">Everything You Need</h2>
                        <p className="text-muted text-lg animate-slide-in-right">One platform to replace them all.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <FeatureCard
                            icon={<BookOpen className="text-primary" size={32} />}
                            title="Learning Engine"
                            desc="3D lessons, AI tutoring, and offline mode for seamless learning."
                        />
                        <FeatureCard
                            icon={<Zap className="text-warning" size={32} />}
                            title="Real-time AI"
                            desc="Instant feedback and personalized learning paths adapted to you."
                        />
                        <FeatureCard
                            icon={<Shield className="text-success" size={32} />}
                            title="Safety & Integrity"
                            desc="Advanced exam monitoring and behavior analysis for fair testing."
                        />
                        <FeatureCard
                            icon={<Users className="text-secondary" size={32} />}
                            title="Community"
                            desc="Global collaboration, shared notes, and a thriving marketplace."
                        />
                    </div>
                </div>
            </section>

            {/* Advanced Features */}
            <section className="py-24 bg-slate-50">
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4">Advanced Capabilities</h2>
                        <p className="text-muted text-lg">Powered by cutting-edge technology</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <AdvancedFeature
                            icon={<Play className="text-primary" size={24} />}
                            title="Adaptive Learning"
                            description="Our AI engine personalizes content delivery based on each student's learning patterns, pace, and comprehension level. Real-time adjustments ensure optimal engagement and knowledge retention."
                            features={[
                                "Personalized content paths",
                                "Real-time difficulty adjustment",
                                "Comprehension analytics",
                                "Adaptive assessment"
                            ]}
                        />

                        <AdvancedFeature
                            icon={<FileText className="text-secondary" size={24} />}
                            title="Intelligent Assessment"
                            description="Automated grading with contextual understanding, plagiarism detection, and detailed feedback generation. Save hours while ensuring consistent, fair evaluation."
                            features={[
                                "Auto-grading with AI",
                                "Plagiarism detection",
                                "Contextual feedback",
                                "Performance analytics"
                            ]}
                        />

                        <AdvancedFeature
                            icon={<BarChart2 className="text-success" size={24} />}
                            title="Comprehensive Analytics"
                            description="Deep insights into learning patterns, engagement metrics, and performance trends. Make data-driven decisions to improve educational outcomes."
                            features={[
                                "Learning pattern analysis",
                                "Engagement tracking",
                                "Performance forecasting",
                                "Intervention recommendations"
                            ]}
                        />

                        <AdvancedFeature
                            icon={<Shield className="text-warning" size={24} />}
                            title="Advanced Monitoring"
                            description="Ensure academic integrity and student safety with our comprehensive monitoring system that detects and prevents cheating while maintaining privacy."
                            features={[
                                "Screen recording detection",
                                "Phone usage monitoring",
                                "Focus tracking",
                                "Behavior analysis"
                            ]}
                        />
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-24 bg-gradient-to-r from-primary to-accent text-white">
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4">Trusted by Educators Worldwide</h2>
                        <p className="text-lg opacity-90">Join thousands of institutions transforming education</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <StatItem number="500+" label="Schools" />
                        <StatItem number="150K+" label="Students" />
                        <StatItem number="98%" label="Satisfaction" />
                        <StatItem number="4.9/5" label="Average Rating" />
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24">
                <div className="container">
                    <div className="max-w-3xl mx-auto text-center">
                        <h2 className="text-4xl font-bold mb-6">Ready to Transform Education?</h2>
                        <p className="text-xl text-muted mb-10">
                            Join thousands of educators and students already using StudyBolt to revolutionize learning.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link to="/register" className="btn btn-primary text-lg px-8 py-4">
                                Start Free Trial
                            </Link>
                            <Link to="/demo" className="btn btn-outline text-lg px-8 py-4">
                                Schedule Demo
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

const FeatureCard = ({ icon, title, desc }) => (
    <div className="card group hover:border-primary/20 transition-all duration-300 hover:-translate-y-2">
        <div className="mb-6 p-4 bg-slate-50 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300">{icon}</div>
        <h3 className="text-xl font-bold mb-3">{title}</h3>
        <p className="text-muted leading-relaxed">{desc}</p>
    </div>
);

const AdvancedFeature = ({ icon, title, description, features }) => (
    <div className="card">
        <div className="flex items-start mb-6">
            <div className="p-3 bg-primary/10 rounded-lg mr-4">
                {icon}
            </div>
            <h3 className="text-2xl font-bold">{title}</h3>
        </div>
        <p className="text-muted mb-6">{description}</p>
        <ul className="space-y-3">
            {features.map((feature, index) => (
                <li key={index} className="flex items-center">
                    <CheckCircle className="text-success mr-3 flex-shrink-0" size={20} />
                    <span>{feature}</span>
                </li>
            ))}
        </ul>
    </div>
);

const StatItem = ({ number, label }) => (
    <div className="p-6">
        <div className="text-4xl font-bold mb-2">{number}</div>
        <div className="text-lg opacity-90">{label}</div>
    </div>
);

export default LandingPage;