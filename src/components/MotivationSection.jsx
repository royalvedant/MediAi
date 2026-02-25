import React from 'react';
import { motion } from 'framer-motion';
import BrainHologram from './ui/BrainHologram';
import { fadeUp, slideInLeft, slideInRight } from '../utils/animations';

const MotivationSection = () => {
    return (
        <section id="motivation" className="w-full py-24 px-6 relative z-10 overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">

                {/* Left: AI Hologram */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={slideInLeft}
                    className="flex-1 w-full"
                >
                    <BrainHologram />
                </motion.div>

                {/* Right: Text & Counters */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={slideInRight}
                    className="flex-1 w-full space-y-8"
                >
                    <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold leading-tight">
                        Intelligent <span className="text-secondary glow-text">Prescription Analysis</span>
                    </motion.h2>

                    <motion.p variants={fadeUp} className="text-xl text-textMuted leading-relaxed">
                        Our AI bridges the gap between doctors and patients using intelligent prescription analysis, multilingual explanations, and verified medical data.
                    </motion.p>

                    <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
                        {/* Stat 1 */}
                        <div className="bg-surface/50 border border-white/10 rounded-xl p-6 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            <h4 className="text-4xl font-extrabold text-primary mb-2 glow-text">98%</h4>
                            <p className="text-textMuted font-medium text-sm tracking-wide">EXTRACTION ACCURACY</p>
                        </div>

                        {/* Stat 2 */}
                        <div className="bg-surface/50 border border-white/10 rounded-xl p-6 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            <h4 className="text-4xl font-extrabold text-secondary mb-2 glow-text">4+</h4>
                            <p className="text-textMuted font-medium text-sm tracking-wide">REGIONAL LANGUAGES</p>
                        </div>

                        {/* Stat 3 */}
                        <div className="bg-surface/50 border border-white/10 rounded-xl p-6 relative overflow-hidden group sm:col-span-2">
                            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="flex items-center gap-4">
                                <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse-glow" />
                                <div>
                                    <h4 className="text-2xl font-bold text-white mb-1">Real-time alerts</h4>
                                    <p className="text-textMuted font-medium text-sm tracking-wide">DRUG INTERACTION DETECTION</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>

            </div>
        </section>
    );
};

export default MotivationSection;
