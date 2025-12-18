'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import ScrollAnimation from '@/components/ScrollAnimation';
import ServiceCard from '@/components/ServiceCard';
import {
    CubeTransparentIcon,
    CommandLineIcon,
    CpuChipIcon,
    CloudIcon,
    ChartBarIcon,
    ShieldCheckIcon,
    ArrowRightIcon,
    MegaphoneIcon,
} from '@heroicons/react/24/outline';

const services = [
    {
        id: 'saas',
        title: 'SaaS & Product Development',
        description: 'Build scalable, multi-tenant SaaS applications with modern architectures. From MVP to enterprise-grade solutions, we deliver products that scale.',
        icon: <CubeTransparentIcon className="w-8 h-8" />,
        features: [
            'Multi-tenant Architecture',
            'Subscription Management',
            'API Design & Integration',
            'Performance Optimization',
            'White-label Solutions',
        ],
    },
    {
        id: 'architecture',
        title: 'System Architecture',
        description: 'Design and implement robust, scalable system architectures that support your business growth and technical requirements.',
        icon: <CommandLineIcon className="w-8 h-8" />,
        features: [
            'Microservices Design',
            'Event-Driven Architecture',
            'Database Optimization',
            'API Gateway Design',
            'System Integration',
        ],
    },
    {
        id: 'ai',
        title: 'AI & Machine Learning',
        description: 'Leverage cutting-edge AI and ML technologies to automate processes, gain insights, and create intelligent applications.',
        icon: <CpuChipIcon className="w-8 h-8" />,
        features: [
            'Natural Language Processing',
            'Computer Vision',
            'Predictive Analytics',
            'ML Model Development',
            'AI Integration',
        ],
    },
    {
        id: 'cloud',
        title: 'Cloud & DevOps',
        description: 'Design and implement robust cloud infrastructure with CI/CD pipelines, automated deployments, and comprehensive monitoring.',
        icon: <CloudIcon className="w-8 h-8" />,
        features: [
            'AWS / Azure / GCP',
            'Kubernetes & Docker',
            'CI/CD Pipelines',
            'Infrastructure as Code',
            '24/7 Monitoring',
        ],
    },
    {
        id: 'data',
        title: 'Data & Analytics',
        description: 'Transform raw data into actionable insights with modern data engineering, warehousing, and visualization solutions.',
        icon: <ChartBarIcon className="w-8 h-8" />,
        features: [
            'Data Pipeline Development',
            'Data Warehousing',
            'Business Intelligence',
            'Real-time Analytics',
            'Data Visualization',
        ],
    },
    {
        id: 'security',
        title: 'Cybersecurity',
        description: 'Protect your digital assets with comprehensive security assessments, implementation, and ongoing monitoring services.',
        icon: <ShieldCheckIcon className="w-8 h-8" />,
        features: [
            'Security Audits',
            'Penetration Testing',
            'Compliance (SOC2, GDPR)',
            'Identity Management',
            'Incident Response',
        ],
    },
    {
        id: 'marketing',
        title: 'Digital Marketing & SEO',
        description: 'Grow your online presence with data-driven digital marketing strategies, paid advertising campaigns, and search engine optimization.',
        icon: <MegaphoneIcon className="w-8 h-8" />,
        features: [
            'SEO Optimization',
            'Google Ads (PPC)',
            'Facebook & Meta Ads',
            'Social Media Marketing',
            'Content Marketing',
        ],
    },
];

const process = [
    {
        step: '01',
        title: 'Discovery',
        description: 'We dive deep into understanding your business needs, challenges, and goals.',
    },
    {
        step: '02',
        title: 'Strategy',
        description: 'Develop a comprehensive roadmap tailored to your specific requirements.',
    },
    {
        step: '03',
        title: 'Development',
        description: 'Agile development with regular check-ins and iterative improvements.',
    },
    {
        step: '04',
        title: 'Deployment',
        description: 'Seamless deployment with thorough testing and documentation.',
    },
    {
        step: '05',
        title: 'Support',
        description: 'Ongoing maintenance, optimization, and support for long-term success.',
    },
];

export default function ServicesPage() {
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
                            <CubeTransparentIcon className="w-4 h-4" />
                            Our Services
                        </motion.div>
                        <h1 className="mb-6">
                            End-to-End <span className="gradient-text">Digital Solutions</span>
                        </h1>
                        <p className="text-xl text-[var(--text-secondary)]">
                            From concept to deployment, we offer comprehensive services to transform
                            your business with cutting-edge technology.
                        </p>
                    </ScrollAnimation>
                </div>
            </section>

            {/* Services Grid */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <ServiceCard
                                key={service.id}
                                id={service.id}
                                title={service.title}
                                description={service.description}
                                icon={service.icon}
                                features={service.features}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section className="section-padding">
                <div className="container-custom">
                    <ScrollAnimation className="text-center mb-16">
                        <h2 className="mb-4">Our <span className="gradient-text">Process</span></h2>
                        <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
                            A proven methodology that ensures project success from start to finish.
                        </p>
                    </ScrollAnimation>

                    <div className="relative">
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4">
                            {process.map((item, index) => (
                                <motion.div
                                    key={item.step}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="relative text-center"
                                >
                                    {/* Step Circle with white background for clean look */}
                                    <div className="relative">
                                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg relative z-10 shadow-lg">
                                            {item.step}
                                        </div>
                                        {/* Connector line - only show between items on large screens */}
                                        {index < process.length - 1 && (
                                            <div className="hidden lg:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-1rem)] h-0.5 bg-gradient-to-r from-[var(--primary)]/50 to-[var(--accent)]/50" />
                                        )}
                                    </div>
                                    <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                                    <p className="text-sm text-[var(--text-secondary)] max-w-[200px] mx-auto">{item.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" />
                <div className="container-custom relative z-10 text-center text-white">
                    <ScrollAnimation>
                        <h2 className="text-white mb-4">Ready to Get Started?</h2>
                        <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
                            Let&apos;s discuss your project requirements and find the perfect solution for your business.
                        </p>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[var(--primary)] font-semibold rounded-xl hover:bg-gray-100 transition-colors shadow-lg"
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
