'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import ScrollAnimation from '@/components/ScrollAnimation';
import { FolderIcon, ArrowRightIcon } from '@heroicons/react/24/outline';

const caseStudies = [
    {
        id: 'fintech-platform',
        title: 'FinTech Payment Platform',
        category: 'SaaS & Product Dev',
        description: 'Built a scalable payment processing platform handling $500M+ in annual transactions with 99.99% uptime.',
        results: [
            '99.99% uptime achieved',
            '500M+ transactions processed',
            '40% reduction in processing time',
        ],
        tech: ['React', 'Node.js', 'AWS', 'PostgreSQL'],
        color: '#1E40AF',
    },
    {
        id: 'healthcare-ai',
        title: 'Healthcare AI Diagnostics',
        category: 'AI & Machine Learning',
        description: 'Developed an AI-powered diagnostic tool that helps doctors identify diseases with 95% accuracy.',
        results: [
            '95% diagnostic accuracy',
            '60% faster diagnosis',
            '10K+ patients served',
        ],
        tech: ['Python', 'TensorFlow', 'React', 'GCP'],
        color: '#0D9488',
    },
    {
        id: 'ecommerce-cloud',
        title: 'E-commerce Cloud Migration',
        category: 'Cloud & DevOps',
        description: 'Migrated a legacy e-commerce system to cloud-native architecture, reducing costs by 45%.',
        results: [
            '45% cost reduction',
            '3x performance improvement',
            'Zero downtime migration',
        ],
        tech: ['Kubernetes', 'Docker', 'Terraform', 'Azure'],
        color: '#6366F1',
    },
    {
        id: 'banking-security',
        title: 'Banking Security Overhaul',
        category: 'Cybersecurity',
        description: 'Implemented comprehensive security measures for a major bank, achieving SOC2 compliance.',
        results: [
            'SOC2 Type II compliant',
            '0 security breaches',
            '100% audit pass rate',
        ],
        tech: ['AWS', 'Vault', 'Splunk', 'Python'],
        color: '#DC2626',
    },
    {
        id: 'retail-analytics',
        title: 'Retail Analytics Platform',
        category: 'Data & Analytics',
        description: 'Built a real-time analytics platform that increased retail chain sales by 25%.',
        results: [
            '25% sales increase',
            'Real-time insights',
            '1M+ data points daily',
        ],
        tech: ['Spark', 'Kafka', 'Elasticsearch', 'React'],
        color: '#F59E0B',
    },
    {
        id: 'logistics-system',
        title: 'Logistics Management System',
        category: 'System Architecture',
        description: 'Designed and built a microservices-based logistics system handling 100K+ daily shipments.',
        results: [
            '100K+ daily shipments',
            '30% efficiency gain',
            '50% error reduction',
        ],
        tech: ['Go', 'Kubernetes', 'RabbitMQ', 'MongoDB'],
        color: '#8B5CF6',
    },
];

export default function CaseStudiesPage() {
    return (
        <div className="pt-24">
            {/* Hero Section */}
            <section className="section-padding relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/5 to-[var(--accent)]/5" />
                <div className="container-custom relative z-10">
                    <ScrollAnimation className="text-center max-w-4xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] text-sm font-medium mb-6"
                        >
                            <FolderIcon className="w-4 h-4" />
                            Case Studies
                        </motion.div>
                        <h1 className="mb-6">
                            Our <span className="gradient-text">Success Stories</span>
                        </h1>
                        <p className="text-xl text-[var(--text-secondary)]">
                            Real-world examples of how we&apos;ve helped businesses transform
                            and achieve remarkable results.
                        </p>
                    </ScrollAnimation>
                </div>
            </section>

            {/* Case Studies Grid */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {caseStudies.map((study, index) => (
                            <motion.div
                                key={study.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group"
                            >
                                <div className="card h-full flex flex-col hover:border-[var(--primary)]">
                                    {/* Header */}
                                    <div className="flex items-start justify-between mb-4">
                                        <div
                                            className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold"
                                            style={{ backgroundColor: study.color }}
                                        >
                                            {study.title[0]}
                                        </div>
                                        <span className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--background)] text-[var(--text-secondary)]">
                                            {study.category}
                                        </span>
                                    </div>

                                    {/* Content */}
                                    <h3 className="text-lg font-bold mb-3 group-hover:text-[var(--primary)] transition-colors">
                                        {study.title}
                                    </h3>
                                    <p className="text-[var(--text-secondary)] text-sm mb-4 flex-grow">
                                        {study.description}
                                    </p>

                                    {/* Results */}
                                    <div className="space-y-2 mb-4 pt-4 border-t border-[var(--border-color)]">
                                        {study.results.map((result, i) => (
                                            <div key={i} className="flex items-center gap-2 text-sm">
                                                <svg className="w-4 h-4 text-[var(--accent)]" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                </svg>
                                                <span className="text-[var(--text-primary)]">{result}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Tech Stack */}
                                    <div className="flex flex-wrap gap-2 mt-auto">
                                        {study.tech.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-2 py-1 rounded-md bg-[var(--background)] text-xs text-[var(--text-secondary)]"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] rounded-3xl p-12 text-white">
                        <div className="grid md:grid-cols-4 gap-8 text-center">
                            {[
                                { value: '150+', label: 'Projects Completed' },
                                { value: '$2B+', label: 'Client Revenue Impact' },
                                { value: '99%', label: 'Client Satisfaction' },
                                { value: '50+', label: 'Industries Served' },
                            ].map((stat, index) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <div className="text-4xl font-bold mb-2">{stat.value}</div>
                                    <div className="text-white/80 text-sm">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding bg-white">
                <div className="container-custom text-center">
                    <ScrollAnimation>
                        <h2 className="mb-4">Ready to Be Our Next <span className="gradient-text">Success Story</span>?</h2>
                        <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto mb-8">
                            Let&apos;s discuss how we can help your business achieve similar results.
                        </p>
                        <Link
                            href="/contact"
                            className="btn-primary inline-flex items-center gap-2"
                        >
                            Start Your Project
                            <ArrowRightIcon className="w-5 h-5" />
                        </Link>
                    </ScrollAnimation>
                </div>
            </section>
        </div>
    );
}
