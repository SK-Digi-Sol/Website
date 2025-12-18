'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import LottieAnimation from './LottieAnimation';

interface ServiceCardProps {
    title: string;
    description: string;
    icon?: ReactNode;
    lottieUrl?: string;
    features?: string[];
    id?: string;
}

export default function ServiceCard({
    title,
    description,
    icon,
    lottieUrl,
    features = [],
    id,
}: ServiceCardProps) {
    return (
        <motion.div
            id={id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="card group hover:border-[var(--primary)] cursor-pointer"
        >
            {/* Icon or Animation */}
            <div className="mb-6 h-20 w-20 rounded-2xl bg-gradient-to-br from-[var(--primary)]/10 to-[var(--accent)]/10 flex items-center justify-center overflow-hidden group-hover:scale-110 transition-transform duration-300">
                {lottieUrl ? (
                    <LottieAnimation
                        src={lottieUrl}
                        className="w-16 h-16"
                        playOnView
                    />
                ) : (
                    <div className="text-[var(--primary)]">
                        {icon}
                    </div>
                )}
            </div>

            {/* Content */}
            <h3 className="text-xl font-bold mb-3 group-hover:text-[var(--primary)] transition-colors">
                {title}
            </h3>
            <p className="text-[var(--text-secondary)] mb-4 leading-relaxed">
                {description}
            </p>

            {/* Features List */}
            {features.length > 0 && (
                <ul className="space-y-2 mt-4 pt-4 border-t border-[var(--border-color)]">
                    {features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                            <svg className="w-4 h-4 text-[var(--accent)] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            {feature}
                        </li>
                    ))}
                </ul>
            )}

            {/* Learn More Link */}
            <div className="mt-6 flex items-center gap-2 text-[var(--primary)] font-medium text-sm group-hover:gap-4 transition-all">
                <span>Learn More</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
            </div>
        </motion.div>
    );
}
