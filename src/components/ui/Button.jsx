import React from 'react';
import { motion } from 'framer-motion';
import { twMerge } from 'tailwind-merge';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyles = "relative inline-flex items-center justify-center px-8 py-3 overflow-hidden font-bold rounded-lg group focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background transition-all duration-300";

    const variants = {
        primary: "bg-primary text-background hover:bg-white hover:shadow-[0_0_20px_rgba(0,240,255,0.8)]",
        outline: "border-2 border-primary text-primary hover:bg-primary/10 hover:shadow-[0_0_15px_rgba(0,240,255,0.5)] glow-text",
        ghost: "text-textMain hover:text-primary hover:bg-white/5",
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={twMerge(baseStyles, variants[variant], className)}
            {...props}
        >
            <span className="relative z-10">{children}</span>
            {variant === 'primary' && (
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[scan_1s_ease-in-out_infinite] skew-x-12" />
            )}
        </motion.button>
    );
};

export default Button;
