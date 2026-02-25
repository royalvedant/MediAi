import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Activity, BrainCircuit } from 'lucide-react';
import GlassCard from './ui/GlassCard';
import { fadeUp, staggerContainer } from '../utils/animations';

const ProblemSection = () => {
    return (
        <section id="problem" className="w-full py-24 px-6 relative z-10">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                    className="text-center mb-16"
                >
                    <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-6">
                        The Healthcare <span className="text-red-400 glow-text">Communication Gap</span>
                    </motion.h2>
                    <motion.p variants={fadeUp} className="text-lg text-textMuted max-w-3xl mx-auto">
                        In the current healthcare landscape, there is a critical disconnect between clinical documentation and patient comprehension.
                    </motion.p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {/* Card 1 */}
                    <motion.div variants={fadeUp}>
                        <GlassCard className="h-full border-red-500/20 hover:border-red-400/50 hover:shadow-[0_0_30px_rgba(248,113,113,0.15)]">
                            <div className="bg-red-500/10 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                                <BrainCircuit className="w-7 h-7 text-red-400" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse-glow" />
                                Low Health Literacy
                            </h3>
                            <p className="text-textMuted leading-relaxed">
                                Patients frequently do not understand why a medicine is prescribed or the severity of their lab results.
                            </p>
                        </GlassCard>
                    </motion.div>

                    {/* Card 2 */}
                    <motion.div variants={fadeUp}>
                        <GlassCard className="h-full border-red-500/20 hover:border-red-400/50 hover:shadow-[0_0_30px_rgba(248,113,113,0.15)] relative overflow-hidden">
                            <div className="absolute inset-0 bg-red-500/5 animate-[pulse_4s_ease-in-out_infinite]" />
                            <div className="relative z-10">
                                <div className="bg-red-500/10 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                                    <AlertTriangle className="w-7 h-7 text-red-400" />
                                </div>
                                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse-glow" />
                                    Medication Errors
                                </h3>
                                <p className="text-textMuted mb-6 leading-relaxed">
                                    Misinterpretation of dosages or timing in handwritten notes leads to severe consequences.
                                </p>
                                <div className="inline-block px-4 py-2 rounded-lg bg-red-500/20 border border-red-500/30">
                                    <span className="text-red-300 font-bold">1.5 Million</span>
                                    <span className="text-red-400/70 text-sm ml-2">preventable adverse events annually</span>
                                </div>
                            </div>
                        </GlassCard>
                    </motion.div>

                    {/* Card 3 */}
                    <motion.div variants={fadeUp}>
                        <GlassCard className="h-full border-red-500/20 hover:border-red-400/50 hover:shadow-[0_0_30px_rgba(248,113,113,0.15)]">
                            <div className="bg-red-500/10 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                                <Activity className="w-7 h-7 text-red-400" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse-glow" />
                                High Anxiety
                            </h3>
                            <p className="text-textMuted leading-relaxed">
                                Jargon-heavy reports cause undue stress, leading patients to seek unverified "Google-searched" interpretations.
                            </p>
                        </GlassCard>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default ProblemSection;
