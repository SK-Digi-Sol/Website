'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface HeroSectionProps {
    title: string;
    subtitle?: string;
    description: string;
    primaryCTA?: { text: string; href: string };
    secondaryCTA?: { text: string; href: string };
    showPattern?: boolean;
}

export default function HeroSection({
    title,
    subtitle,
    description,
    primaryCTA,
    secondaryCTA,
    showPattern = true,
}: HeroSectionProps) {
    return (
        <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
            {/* Background Pattern */}
            {showPattern && (
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-0 -right-1/4 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-[var(--primary)]/5 to-[var(--accent)]/5 blur-3xl" />
                    <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[var(--accent)]/5 to-[var(--primary)]/5 blur-3xl" />
                </div>
            )}

            <div className="container-custom relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Content */}
                    <div>
                        {subtitle && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] text-sm font-medium mb-6"
                            >
                                <span className="w-2 h-2 rounded-full bg-[var(--primary)] animate-pulse" />
                                {subtitle}
                            </motion.div>
                        )}

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="mb-6"
                        >
                            {title.split(' ').map((word, i) => (
                                <span key={i}>
                                    {i === 0 || word.toLowerCase() === 'solutions' || word.toLowerCase() === 'digital' ? (
                                        <span className="gradient-text">{word} </span>
                                    ) : (
                                        <span>{word} </span>
                                    )}
                                </span>
                            ))}
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="text-lg text-[var(--text-secondary)] mb-8 max-w-xl"
                        >
                            {description}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="flex flex-wrap gap-4"
                        >
                            {primaryCTA && (
                                <Link href={primaryCTA.href} className="btn-primary">
                                    {primaryCTA.text}
                                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </Link>
                            )}
                            {secondaryCTA && (
                                <Link href={secondaryCTA.href} className="btn-secondary">
                                    {secondaryCTA.text}
                                </Link>
                            )}
                        </motion.div>

                        {/* Stats */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-[var(--border-color)]"
                        >
                            {[
                                { value: '150+', label: 'Projects Delivered' },
                                { value: '50+', label: 'Happy Clients' },
                                { value: '99%', label: 'Client Satisfaction' },
                            ].map((stat, index) => (
                                <div key={index}>
                                    <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                                    <div className="text-sm text-[var(--text-secondary)]">{stat.label}</div>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Animated 3D Visual */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="relative hidden lg:block"
                    >
                        <div className="relative w-full aspect-square max-w-lg mx-auto">
                            {/* Glow Effect */}
                            <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/20 to-[var(--accent)]/20 rounded-full blur-3xl animate-pulse" />

                            {/* Animated Shapes */}
                            <div className="relative z-10 w-full h-full flex items-center justify-center">
                                {/* Main Circle */}
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                    className="absolute w-80 h-80 rounded-full border-2 border-dashed border-[var(--primary)]/30"
                                />

                                {/* Inner Circle */}
                                <motion.div
                                    animate={{ rotate: -360 }}
                                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                                    className="absolute w-60 h-60 rounded-full border-2 border-dashed border-[var(--accent)]/30"
                                />

                                {/* Floating Elements */}
                                <motion.div
                                    animate={{ y: [-10, 10, -10] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute top-1/4 left-1/4 w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--primary)] to-[var(--primary-light)] shadow-lg flex items-center justify-center"
                                >
                                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </motion.div>

                                <motion.div
                                    animate={{ y: [10, -10, 10] }}
                                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute top-1/3 right-1/4 w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent-light)] shadow-lg flex items-center justify-center"
                                >
                                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                                    </svg>
                                </motion.div>

                                <motion.div
                                    animate={{ y: [-5, 15, -5] }}
                                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute bottom-1/3 left-1/3 w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 shadow-lg flex items-center justify-center"
                                >
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                    </svg>
                                </motion.div>

                                {/* Center Element */}
                                <motion.div
                                    animate={{ scale: [1, 1.1, 1] }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                    className="w-24 h-24 rounded-3xl bg-white shadow-2xl flex items-center justify-center border border-[var(--border-color)]"
                                >
                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center">
                                        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                        </svg>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

