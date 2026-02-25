import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, Menu, X } from 'lucide-react';
import Button from './ui/Button';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-background/80 backdrop-blur-md border-b border-white/10 shadow-lg shadow-primary/5 py-4' : 'bg-transparent py-6'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-2 group cursor-pointer">
                    <div className="relative flex items-center justify-center p-2 rounded-lg bg-primary/10 border border-primary/20 group-hover:border-primary/50 transition-colors">
                        <Activity className="w-6 h-6 text-primary group-hover:animate-pulse" />
                        <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white glow-text">
                        Medi<span className="text-primary">Core</span>.AI
                    </span>
                </div>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    <a href="#features" className="text-sm font-medium text-textMuted hover:text-white transition-colors">Features</a>
                    <a href="#how-it-works" className="text-sm font-medium text-textMuted hover:text-white transition-colors">How it Works</a>
                    <a href="#validation" className="text-sm font-medium text-textMuted hover:text-white transition-colors">Validation</a>
                    <Button variant="primary" className="px-6 py-2 text-sm">Get Early Access</Button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-textMuted hover:text-white"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden absolute top-full left-0 w-full bg-background/95 backdrop-blur-xl border-b border-white/10 py-4 px-6 flex flex-col gap-4"
                >
                    <a href="#features" className="text-sm font-medium text-textMuted hover:text-primary transition-colors">Features</a>
                    <a href="#how-it-works" className="text-sm font-medium text-textMuted hover:text-primary transition-colors">How it Works</a>
                    <a href="#validation" className="text-sm font-medium text-textMuted hover:text-primary transition-colors">Validation</a>
                    <Button variant="primary" className="w-full">Get Early Access</Button>
                </motion.div>
            )}
        </motion.nav>
    );
};

export default Navbar;
