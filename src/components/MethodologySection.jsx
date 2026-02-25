import React from 'react';
import { motion } from 'framer-motion';
import { FileScan, Cpu, Network, ShieldCheck, CheckCircle } from 'lucide-react';
import { fadeUp, staggerContainer } from '../utils/animations';

const Step = ({ icon, title, desc, delay, isLast }) => (
    <motion.div
        variants={fadeUp}
        className="relative flex flex-col items-center text-center group w-full md:w-1/5"
    >
        <div className="w-16 h-16 rounded-full bg-surface border border-primary/30 flex items-center justify-center mb-4 relative z-10 group-hover:bg-primary/10 transition-colors shadow-[0_0_15px_rgba(0,240,255,0.1)] group-hover:shadow-[0_0_25px_rgba(0,240,255,0.4)] group-hover:scale-110">
            {icon}
        </div>
        <h4 className="font-bold text-lg mb-2 text-white glow-text group-hover:text-primary transition-colors">{title}</h4>
        <p className="text-sm text-textMuted">{desc}</p>

        {/* Connecting Line (Desktop) */}
        {!isLast && (
            <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-primary/50 to-secondary/50 overflow-hidden">
                <motion.div
                    className="h-full w-1/3 bg-white"
                    animate={{ x: ['-100%', '300%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear', delay }}
                />
            </div>
        )}
    </motion.div>
);

const MethodologySection = () => {
    return (
        <section id="how-it-works" className="w-full py-24 px-6 relative z-10">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                    className="text-center mb-20"
                >
                    <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold mb-6">
                        Core <span className="text-secondary glow-text">AI Architecture</span>
                    </motion.h2>
                    <motion.p variants={fadeUp} className="text-lg text-textMuted max-w-2xl mx-auto">
                        A secure, pipelined approach to ensuring your medical data is accurately read, verified, and safely explained.
                    </motion.p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                    className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4 relative"
                >
                    <Step
                        icon={<FileScan className="w-8 h-8 text-primary" />}
                        title="OCR Module"
                        desc="Extracts text from handwritten prescriptions & reports."
                        delay={0}
                    />
                    <Step
                        icon={<Cpu className="w-8 h-8 text-secondary" />}
                        title="Medical NLP"
                        desc="Core extraction of medicine names, doses, frequencies."
                        delay={0.5}
                    />
                    <Step
                        icon={<Network className="w-8 h-8 text-primary" />}
                        title="RAG Pipeline"
                        desc="Retrieves data from verified medical databases."
                        delay={1}
                    />
                    <Step
                        icon={<ShieldCheck className="w-8 h-8 text-red-400" />}
                        title="Risk Alert"
                        desc="Detects potential drug interactions & dosage errors."
                        delay={1.5}
                    />
                    <Step
                        icon={<CheckCircle className="w-8 h-8 text-green-400" />}
                        title="Simplified Explanation"
                        desc="Generates easy-to-understand insights in multiple languages."
                        isLast
                    />
                </motion.div>
            </div>
        </section>
    );
};

export default MethodologySection;
