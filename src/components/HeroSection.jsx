import React from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, FileText, PlayCircle } from 'lucide-react';
import NeuralBackground from './ui/NeuralBackground';
import Button from './ui/Button';
import { fadeUp, staggerContainer } from '../utils/animations';

const HeroSection = () => {
    return (
        <section className="relative w-full min-h-screen flex items-center justify-center pt-24 overflow-hidden">
            {/* 3D Background */}
            <NeuralBackground />

            <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="max-w-4xl"
                >
                    {/* Glowing Badge */}
                    <motion.div variants={fadeUp} className="mb-8 inline-block">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium tracking-wide">
                            <span className="w-2 h-2 rounded-full bg-primary animate-pulse-glow" />
                            Next-Gen Medical AI Assistant
                        </span>
                    </motion.div>

                    {/* Main Headline */}
                    <motion.h1
                        variants={fadeUp}
                        className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight"
                    >
                        AI-Powered Prescription &<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary glow-text">
                            Medical Report Interpreter
                        </span>
                    </motion.h1>

                    {/* Subheading */}
                    <motion.p
                        variants={fadeUp}
                        className="text-xl md:text-2xl text-textMuted mb-12 max-w-2xl mx-auto leading-relaxed"
                    >
                        Transforming Complex Medical Language into Clear, Actionable Insights.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        variants={fadeUp}
                        className="flex flex-col sm:flex-row items-center justify-center gap-6"
                    >
                        <Button variant="primary" className="w-full sm:w-auto text-lg py-4">
                            <UploadCloud className="w-5 h-5 mr-2" />
                            Upload Prescription
                        </Button>
                        <Button variant="outline" className="w-full sm:w-auto text-lg py-4">
                            <FileText className="w-5 h-5 mr-2" />
                            Analyze Medical Report
                        </Button>
                        <Button variant="ghost" className="w-full sm:w-auto text-lg py-4 gap-2 text-textMuted hover:text-white">
                            <PlayCircle className="w-5 h-5" />
                            Try Demo
                        </Button>
                    </motion.div>
                </motion.div>

                {/* Floating elements animation */}
                <motion.div
                    animate={{
                        y: [0, -20, 0],
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="mt-20 relative w-full max-w-3xl aspect-video rounded-2xl border border-white/10 bg-surface/30 backdrop-blur-sm overflow-hidden shadow-[0_0_50px_rgba(0,240,255,0.1)]"
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
                    {/* Mockup or scanner UI effect inside the hero frame */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-30">
                        <div className="w-full h-1 bg-primary animate-scan shadow-[0_0_20px_rgba(0,240,255,1)]" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default HeroSection;
