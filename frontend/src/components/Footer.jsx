import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white mt-auto border-t border-slate-700/50">
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
                    {/* Brand Section */}
                    <div className="lg:col-span-1">
                        <h3 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-4">
                            StudyBolt
                        </h3>
                        <p className="text-slate-400 leading-relaxed text-sm mb-6">
                            The World's First Education Operating System. Empowering students, teachers, and schools worldwide.
                        </p>
                        <div className="flex gap-3">
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-slate-800/50 hover:bg-indigo-600 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-indigo-500/30"
                                aria-label="Facebook"
                            >
                                <Facebook size={18} />
                            </a>
                            <a
                                href="https://twitter.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-slate-800/50 hover:bg-indigo-600 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-indigo-500/30"
                                aria-label="Twitter"
                            >
                                <Twitter size={18} />
                            </a>
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-slate-800/50 hover:bg-indigo-600 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-indigo-500/30"
                                aria-label="LinkedIn"
                            >
                                <Linkedin size={18} />
                            </a>
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-slate-800/50 hover:bg-indigo-600 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-indigo-500/30"
                                aria-label="Instagram"
                            >
                                <Instagram size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-base font-semibold mb-6 text-white uppercase tracking-wider text-sm">Quick Links</h4>
                        <ul className="space-y-3" style={{ listStyleType: 'none', paddingLeft: 0, margin: 0 }}>
                            <li>
                                <Link to="/" className="text-slate-400 hover:text-indigo-400 transition-all duration-200 inline-block hover:translate-x-1 text-sm">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link to="/about" className="text-slate-400 hover:text-indigo-400 transition-all duration-200 inline-block hover:translate-x-1 text-sm">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link to="/features" className="text-slate-400 hover:text-indigo-400 transition-all duration-200 inline-block hover:translate-x-1 text-sm">
                                    Features
                                </Link>
                            </li>
                            <li>
                                <Link to="/pricing" className="text-slate-400 hover:text-indigo-400 transition-all duration-200 inline-block hover:translate-x-1 text-sm">
                                    Pricing
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" className="text-slate-400 hover:text-indigo-400 transition-all duration-200 inline-block hover:translate-x-1 text-sm">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="text-base font-semibold mb-6 text-white uppercase tracking-wider text-sm">Resources</h4>
                        <ul className="space-y-3" style={{ listStyleType: 'none', paddingLeft: 0, margin: 0 }}>
                            <li>
                                <Link to="/help" className="text-slate-400 hover:text-indigo-400 transition-all duration-200 inline-block hover:translate-x-1 text-sm">
                                    Help Center
                                </Link>
                            </li>
                            <li>
                                <Link to="/docs" className="text-slate-400 hover:text-indigo-400 transition-all duration-200 inline-block hover:translate-x-1 text-sm">
                                    Documentation
                                </Link>
                            </li>
                            <li>
                                <Link to="/blog" className="text-slate-400 hover:text-indigo-400 transition-all duration-200 inline-block hover:translate-x-1 text-sm">
                                    Blog
                                </Link>
                            </li>
                            <li>
                                <Link to="/privacy" className="text-slate-400 hover:text-indigo-400 transition-all duration-200 inline-block hover:translate-x-1 text-sm">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link to="/terms" className="text-slate-400 hover:text-indigo-400 transition-all duration-200 inline-block hover:translate-x-1 text-sm">
                                    Terms of Service
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* New Account Section */}
                    <div className="flex flex-col items-start gap-4">
                        <h4 className="text-base font-semibold mb-6 text-white uppercase tracking-wider text-sm">Account</h4>
                        <div className="flex flex-col space-y-3">
                            <Link
                                to="/login"
                                className="w-full text-center px-6 py-2 border border-indigo-600 text-indigo-600 rounded-md hover:bg-indigo-600 hover:text-white transition-colors duration-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                aria-label="Login"
                            >
                                Log In
                            </Link>
                            <Link
                                to="/signup"
                                className="w-full text-center px-6 py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition-colors duration-300 shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                aria-label="Sign Up"
                            >
                                Sign Up
                            </Link>
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-base font-semibold mb-6 text-white uppercase tracking-wider text-sm">Contact Us</h4>
                        <ul className="space-y-4" style={{ listStyleType: 'none', paddingLeft: 0, margin: 0 }}>
                            <li className="flex items-start gap-3 text-slate-400 group">
                                <Mail size={18} className="mt-0.5 flex-shrink-0 text-indigo-400 group-hover:text-indigo-300 transition-colors" />
                                <a href="mailto:support@studybolt.com" className="hover:text-indigo-400 transition-colors duration-200 text-sm break-all">
                                    support@studybolt.com
                                </a>
                            </li>
                            <li className="flex items-start gap-3 text-slate-400 group">
                                <Phone size={18} className="mt-0.5 flex-shrink-0 text-indigo-400 group-hover:text-indigo-300 transition-colors" />
                                <a href="tel:+15551234567" className="hover:text-indigo-400 transition-colors duration-200 text-sm">
                                    +1 (555) 123-4567
                                </a>
                            </li>
                            <li className="flex items-start gap-3 text-slate-400">
                                <MapPin size={18} className="mt-0.5 flex-shrink-0 text-indigo-400" />
                                <span className="leading-relaxed text-sm">
                                    123 Education Street,<br />
                                    Learning City, ED 12345
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-slate-700/30 mt-12 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-slate-400 text-sm text-center md:text-left">
                            &copy; {currentYear} StudyBolt. All rights reserved.
                        </p>
                        <p className="text-slate-400 text-sm text-center md:text-right">
                            Built with <span className="text-red-400 inline-block animate-pulse">❤️</span> for education
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
