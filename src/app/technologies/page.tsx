'use client';

import { motion } from 'framer-motion';
import ScrollAnimation from '@/components/ScrollAnimation';
import { CpuChipIcon } from '@heroicons/react/24/outline';

const techCategories = [
    {
        name: 'Frontend',
        technologies: [
            { name: 'React', color: '#61DAFB' },
            { name: 'Next.js', color: '#000000' },
            { name: 'Vue.js', color: '#4FC08D' },
            { name: 'Angular', color: '#DD0031' },
            { name: 'TypeScript', color: '#3178C6' },
            { name: 'Tailwind CSS', color: '#06B6D4' },
        ],
    },
    {
        name: 'Backend',
        technologies: [
            { name: 'Node.js', color: '#339933' },
            { name: 'Python', color: '#3776AB' },
            { name: 'Go', color: '#00ADD8' },
            { name: 'Java', color: '#ED8B00' },
            { name: 'Rust', color: '#CE422B' },
            { name: '.NET', color: '#512BD4' },
        ],
    },
    {
        name: 'Cloud & Infrastructure',
        technologies: [
            { name: 'AWS', color: '#FF9900' },
            { name: 'Azure', color: '#0078D4' },
            { name: 'Google Cloud', color: '#4285F4' },
            { name: 'Docker', color: '#2496ED' },
            { name: 'Kubernetes', color: '#326CE5' },
            { name: 'Terraform', color: '#7B42BC' },
        ],
    },
    {
        name: 'Databases',
        technologies: [
            { name: 'PostgreSQL', color: '#4169E1' },
            { name: 'MongoDB', color: '#47A248' },
            { name: 'Redis', color: '#DC382D' },
            { name: 'MySQL', color: '#4479A1' },
            { name: 'Elasticsearch', color: '#005571' },
            { name: 'DynamoDB', color: '#4053D6' },
        ],
    },
    {
        name: 'AI & Machine Learning',
        technologies: [
            { name: 'TensorFlow', color: '#FF6F00' },
            { name: 'PyTorch', color: '#EE4C2C' },
            { name: 'OpenAI', color: '#412991' },
            { name: 'Hugging Face', color: '#FFD21E' },
            { name: 'LangChain', color: '#1C3C3C' },
            { name: 'scikit-learn', color: '#F7931E' },
        ],
    },
    {
        name: 'DevOps & Tools',
        technologies: [
            { name: 'GitHub', color: '#181717' },
            { name: 'GitLab', color: '#FC6D26' },
            { name: 'Jenkins', color: '#D24939' },
            { name: 'Datadog', color: '#632CA6' },
            { name: 'Prometheus', color: '#E6522C' },
            { name: 'Grafana', color: '#F46800' },
        ],
    },
];

export default function TechnologiesPage() {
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
                            <CpuChipIcon className="w-4 h-4" />
                            Technologies
                        </motion.div>
                        <h1 className="mb-6">
                            Our <span className="gradient-text">Tech Stack</span>
                        </h1>
                        <p className="text-xl text-[var(--text-secondary)]">
                            We work with the latest and most reliable technologies to build
                            robust, scalable, and future-proof solutions.
                        </p>
                    </ScrollAnimation>
                </div>
            </section>

            {/* Technologies Grid */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="space-y-16">
                        {techCategories.map((category, categoryIndex) => (
                            <motion.div
                                key={category.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: categoryIndex * 0.1 }}
                            >
                                <h2 className="text-2xl font-bold mb-8 text-center">
                                    {category.name}
                                </h2>
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                                    {category.technologies.map((tech, techIndex) => (
                                        <motion.div
                                            key={tech.name}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: techIndex * 0.05 }}
                                            whileHover={{ y: -8, scale: 1.05 }}
                                            className="group"
                                        >
                                            <div className="card flex flex-col items-center justify-center py-8 group-hover:border-[var(--primary)] group-hover:shadow-lg transition-all">
                                                <div
                                                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 text-2xl font-bold text-white transition-transform group-hover:scale-110"
                                                    style={{ backgroundColor: tech.color }}
                                                >
                                                    {tech.name[0]}
                                                </div>
                                                <span className="font-semibold text-sm text-center">
                                                    {tech.name}
                                                </span>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Expertise Section */}
            <section className="section-padding">
                <div className="container-custom">
                    <ScrollAnimation className="text-center mb-16">
                        <h2 className="mb-4">Our <span className="gradient-text">Expertise</span></h2>
                        <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
                            Beyond individual technologies, we excel in combining them to create comprehensive solutions.
                        </p>
                    </ScrollAnimation>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                title: 'Full-Stack Development',
                                description: 'End-to-end application development with seamless frontend and backend integration.',
                                techs: ['React', 'Node.js', 'PostgreSQL'],
                            },
                            {
                                title: 'Cloud-Native Architecture',
                                description: 'Scalable, resilient applications built for cloud environments.',
                                techs: ['Kubernetes', 'Docker', 'AWS'],
                            },
                            {
                                title: 'AI-Powered Solutions',
                                description: 'Intelligent applications that leverage machine learning and AI.',
                                techs: ['TensorFlow', 'OpenAI', 'Python'],
                            },
                            {
                                title: 'Real-Time Systems',
                                description: 'Low-latency, high-throughput systems for real-time data processing.',
                                techs: ['Redis', 'Kafka', 'Go'],
                            },
                            {
                                title: 'Data Engineering',
                                description: 'Robust data pipelines and analytics infrastructure.',
                                techs: ['Spark', 'Airflow', 'Snowflake'],
                            },
                            {
                                title: 'DevOps & SRE',
                                description: 'Automated deployments, monitoring, and incident management.',
                                techs: ['Terraform', 'Prometheus', 'GitLab'],
                            },
                        ].map((item, index) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="card"
                            >
                                <h3 className="text-lg font-bold mb-3">{item.title}</h3>
                                <p className="text-[var(--text-secondary)] text-sm mb-4">
                                    {item.description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {item.techs.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-3 py-1 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] text-xs font-medium"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" />
                <div className="container-custom relative z-10 text-center text-white">
                    <ScrollAnimation>
                        <h2 className="text-white mb-4">Let&apos;s Build Something Amazing</h2>
                        <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
                            Have a project in mind? We&apos;d love to discuss how our tech expertise can help.
                        </p>
                        <a
                            href="/contact"
                            className="inline-flex items-center px-8 py-4 bg-white text-[var(--primary)] font-semibold rounded-xl hover:bg-gray-100 transition-colors shadow-lg"
                        >
                            Discuss Your Project
                        </a>
                    </ScrollAnimation>
                </div>
            </section>
        </div>
    );
}
