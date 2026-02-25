import React from 'react';
import { motion } from 'framer-motion';
import { Building, Stethoscope, Smartphone, Hospital, Laptop } from 'lucide-react';
import { fadeUp, staggerContainer } from '../utils/animations';

const ScalabilitySection = () => {
    const nodes = [
        { icon: <Hospital className="w-6 h-6 text-primary" />, label: "Hospital Integration", angle: 0 },
        { icon: <Stethoscope className="w-6 h-6 text-secondary" />, label: "Pharmacy Software", angle: 72 },
        { icon: <Smartphone className="w-6 h-6 text-primary" />, label: "Mobile App", angle: 144 },
        { icon: <Building className="w-6 h-6 text-secondary" />, label: "Telemedicine", angle: 216 },
        { icon: <Laptop className="w-6 h-6 text-primary" />, label: "EHR Systems", angle: 288 },
    ];

    return (
        <section id="scalability" className="w-full py-24 px-6 relative z-10 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                    className="text-center mb-16"
                >
                    <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold mb-6">
                        Future <span className="text-secondary glow-text">Scalability</span>
                    </motion.h2>
                    <motion.p variants={fadeUp} className="text-lg text-textMuted max-w-2xl mx-auto">
                        Combines OCR, medical NLP, multilingual explanation, and drug interaction detection in a single ecosystem built to scale.
                    </motion.p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeUp}
                    className="relative max-w-2xl mx-auto aspect-square flex items-center justify-center p-8"
                >
                    {/* Central Hub */}
                    <div className="relative z-20 w-32 h-32 rounded-full bg-surface border-2 border-primary/50 shadow-[0_0_40px_rgba(0,240,255,0.3)] flex items-center justify-center flex-col">
                        <div className="w-3 h-3 bg-primary rounded-full animate-ping absolute top-4 right-4" />
                        <span className="font-bold text-xl text-white glow-text">MediCore</span>
                        <span className="text-[10px] text-primary tracking-widest mt-1">AI ENGINE</span>
                    </div>

                    {/* Rotating Rings */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-8 rounded-full border border-dashed border-white/10"
                    >
                        {nodes.map((node, i) => (
                            <div
                                key={i}
                                className="absolute top-1/2 left-1/2 -mt-8 -ml-8 w-16 h-16 bg-surface/80 backdrop-blur-md rounded-xl border border-white/10 flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                                style={{
                                    transform: `rotate(${node.angle}deg) translateX(140px) rotate(-${node.angle}deg)`,
                                }}
                            >
                                <div className="absolute inset-0 bg-primary/5 animate-pulse rounded-xl" />
                                {node.icon}
                                <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-semibold text-textMuted">
                                    {node.label}
                                </span>
                            </div>
                        ))}
                    </motion.div>

                    <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 rounded-full border border-dotted border-secondary/20"
                    />
                </motion.div>
            </div>
        </section>
    );
};

export default ScalabilitySection;
