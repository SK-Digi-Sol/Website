'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface FeatureCardProps {
    title: string;
    description: string;
    icon: ReactNode;
    index?: number;
}

export default function FeatureCard({
    title,
    description,
    icon,
    index = 0,
}: FeatureCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            className="relative p-6 rounded-2xl bg-white border border-[var(--border-color)] shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden"
        >
            {/* Gradient Background on Hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/5 to-[var(--accent)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="relative z-10">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center mb-4 text-white group-hover:scale-110 transition-transform duration-300">
                    {icon}
                </div>

                {/* Content */}
                <h4 className="text-lg font-bold mb-2 text-[var(--text-primary)]">
                    {title}
                </h4>
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                    {description}
                </p>
            </div>
        </motion.div>
    );
}
