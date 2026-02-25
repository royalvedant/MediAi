import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from './ui/GlassCard';
import { fadeUp, staggerContainer } from '../utils/animations';

const ProgressBar = ({ label, percentage, colorUrl }) => (
    <div className="mb-6">
        <div className="flex justify-between mb-2">
            <span className="text-sm font-semibold text-textMuted tracking-wider">{label}</span>
            <span className="text-sm font-bold glow-text" style={{ color: colorUrl }}>{percentage}%</span>
        </div>
        <div className="w-full h-2 bg-surface rounded-full overflow-hidden border border-white/5">
            <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${percentage}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full rounded-full"
                style={{ backgroundColor: colorUrl, boxShadow: `0 0 10px ${colorUrl}` }}
            />
        </div>
    </div>
);

const ValidationSection = () => {
    return (
        <section id="validation" className="w-full py-24 px-6 relative z-10">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                    className="text-center mb-16"
                >
                    <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold mb-6">
                        Datasets & <span className="text-primary glow-text">Validation</span>
                    </motion.h2>
                    <motion.p variants={fadeUp} className="text-lg text-textMuted max-w-2xl mx-auto">
                        Our models are trained on rich public datasets and government-approved drug databases to ensure absolute reliability.
                    </motion.p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                    className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
                >
                    {/* Dashboard UI */}
                    <motion.div variants={fadeUp}>
                        <GlassCard className="p-8 border-primary/20 bg-surface/80">
                            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 border-b border-white/10 pb-4">
                                <div className="w-3 h-3 rounded-full bg-primary animate-pulse-glow" />
                                Performance Metrics
                            </h3>

                            <ProgressBar label="PRECISION" percentage={97.5} colorUrl="#00F0FF" />
                            <ProgressBar label="RECALL" percentage={96.8} colorUrl="#8A2BE2" />
                            <ProgressBar label="F1 SCORE" percentage={97.1} colorUrl="#00F0FF" />
                            <ProgressBar label="USER COMPREHENSION" percentage={92.4} colorUrl="#34D399" />

                        </GlassCard>
                    </motion.div>

                    {/* Dataset info */}
                    <motion.div variants={fadeUp} className="space-y-6">
                        <div className="p-6 rounded-2xl border border-white/10 bg-white/5 flex gap-4">
                            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                <span className="text-primary font-bold">1</span>
                            </div>
                            <div>
                                <h4 className="text-xl font-bold mb-2">Public Medical Datasets</h4>
                                <p className="text-textMuted text-sm">Large scale anonymized prescription samples analyzed securely.</p>
                            </div>
                        </div>

                        <div className="p-6 rounded-2xl border border-white/10 bg-white/5 flex gap-4">
                            <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                                <span className="text-secondary font-bold">2</span>
                            </div>
                            <div>
                                <h4 className="text-xl font-bold mb-2">Govt-Approved Databases</h4>
                                <p className="text-textMuted text-sm">Cross-verifying every drug interaction with established medical references.</p>
                            </div>
                        </div>

                        <div className="p-6 rounded-2xl border border-white/10 bg-white/5 flex gap-4">
                            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                <span className="text-primary font-bold">3</span>
                            </div>
                            <div>
                                <h4 className="text-xl font-bold mb-2">Synthetic Training Data</h4>
                                <p className="text-textMuted text-sm">Annotated synthetic samples mimicking poor handwriting effectively.</p>
                            </div>
                        </div>
                    </motion.div>

                </motion.div>
            </div>
        </section>
    );
};

export default ValidationSection;
