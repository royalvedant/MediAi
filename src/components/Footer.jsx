import React from 'react';
import { Activity, Twitter, Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="w-full bg-background border-t border-white/10 pt-16 pb-8 px-6 relative z-10">
            <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
                <div className="flex items-center gap-2 mb-6">
                    <Activity className="w-8 h-8 text-primary" />
                    <span className="text-2xl font-bold text-white glow-text">
                        Medi<span className="text-primary">Core</span>.AI
                    </span>
                </div>

                <p className="text-textMuted max-w-md mx-auto mb-8">
                    The future of healthcare communication. Transforming complex medical jargon into clear, actionable insights for everyone.
                </p>

                <div className="flex gap-6 mb-12">
                    <a href="#" className="w-10 h-10 rounded-full bg-surface border border-white/10 flex items-center justify-center text-textMuted hover:text-primary hover:border-primary/50 transition-all hover:shadow-[0_0_15px_rgba(0,240,255,0.3)]">
                        <Twitter className="w-5 h-5" />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-surface border border-white/10 flex items-center justify-center text-textMuted hover:text-white hover:border-white/50 transition-all hover:shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                        <Github className="w-5 h-5" />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-surface border border-white/10 flex items-center justify-center text-textMuted hover:text-primary hover:border-primary/50 transition-all hover:shadow-[0_0_15px_rgba(0,240,255,0.3)]">
                        <Linkedin className="w-5 h-5" />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-surface border border-white/10 flex items-center justify-center text-textMuted hover:text-red-400 hover:border-red-400/50 transition-all hover:shadow-[0_0_15px_rgba(248,113,113,0.3)]">
                        <Mail className="w-5 h-5" />
                    </a>
                </div>

                <div className="w-full flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-sm text-textMuted">
                    <p>&copy; {new Date().getFullYear()} MediCore.AI. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
