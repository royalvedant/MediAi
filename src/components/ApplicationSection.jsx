import React from 'react';
import { motion } from 'framer-motion';
import { FileSearch, Utensils, Bell, Building2, Pill, Globe2 } from 'lucide-react';
import GlassCard from './ui/GlassCard';
import { fadeUp, staggerContainer } from '../utils/animations';

const ApplicationSection = () => {
    const features = [
        {
            icon: <FileSearch className="w-8 h-8 text-primary" />,
            title: "Prescription & Report Analysis",
            desc: "Extracts dosage, duration, side effects, and explains in simple language."
        },
        {
            icon: <Utensils className="w-8 h-8 text-secondary" />,
            title: "Dietary Guidance",
            desc: "Personalized food recommendations during medication."
        },
        {
            icon: <Bell className="w-8 h-8 text-primary" />,
            title: "Smart Reminders",
            desc: "AI-powered medication alerts and follow-up reminders."
        },
        {
            icon: <Building2 className="w-8 h-8 text-secondary" />,
            title: "Hospital Recommendation",
            desc: "Suggests nearest reputed hospitals based on diagnosis."
        },
        {
            icon: <Pill className="w-8 h-8 text-primary" />,
            title: "Medicine Price Comparison",
            desc: "Compares verified pharmacy platforms."
        },
        {
            icon: <Globe2 className="w-8 h-8 text-secondary" />,
            title: "Multilingual Support",
            desc: "Marathi, Hindi, Malayalam, English toggle with animated switch."
        }
    ];

    return (
        <section id="features" className="w-full py-24 px-6 relative z-10">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                    className="text-center mb-16"
                >
                    <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold mb-6">
                        Comprehensive <span className="text-primary glow-text">Ecosystem</span>
                    </motion.h2>
                    <motion.p variants={fadeUp} className="text-lg text-textMuted max-w-2xl mx-auto">
                        A full suite of intelligent tools designed specifically to make healthcare easy to understand and follow.
                    </motion.p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {features.map((item, idx) => (
                        <motion.div key={idx} variants={fadeUp}>
                            <GlassCard className="h-full group">
                                <div className="mb-6 p-4 rounded-xl bg-white/5 inline-block group-hover:scale-110 transition-transform duration-300 shadow-[0_0_15px_rgba(255,255,255,0.05)] group-hover:shadow-[0_0_20px_rgba(0,240,255,0.2)]">
                                    {item.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                                <p className="text-textMuted">{item.desc}</p>
                            </GlassCard>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default ApplicationSection;
