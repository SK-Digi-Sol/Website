'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import ScrollAnimation from '@/components/ScrollAnimation';
import { NewspaperIcon, CalendarIcon, ClockIcon, ArrowRightIcon } from '@heroicons/react/24/outline';

const articles = [
    {
        id: 'future-ai-enterprise',
        title: 'The Future of AI in Enterprise Software',
        excerpt: 'Exploring how artificial intelligence is reshaping enterprise software development and what it means for businesses.',
        category: 'AI & Machine Learning',
        author: 'Dr. Sarah Chen',
        date: 'Dec 15, 2024',
        readTime: '8 min read',
        featured: true,
    },
    {
        id: 'microservices-best-practices',
        title: 'Microservices Architecture: Best Practices for 2024',
        excerpt: 'A comprehensive guide to designing and implementing microservices that scale.',
        category: 'System Architecture',
        author: 'Michael Roberts',
        date: 'Dec 10, 2024',
        readTime: '12 min read',
        featured: true,
    },
    {
        id: 'cloud-cost-optimization',
        title: 'Cloud Cost Optimization Strategies',
        excerpt: 'Practical tips and strategies to reduce your cloud infrastructure costs without sacrificing performance.',
        category: 'Cloud & DevOps',
        author: 'Emily Thompson',
        date: 'Dec 5, 2024',
        readTime: '6 min read',
        featured: false,
    },
    {
        id: 'zero-trust-security',
        title: 'Implementing Zero Trust Security Architecture',
        excerpt: 'A step-by-step guide to implementing zero trust security in your organization.',
        category: 'Cybersecurity',
        author: 'David Kumar',
        date: 'Nov 28, 2024',
        readTime: '10 min read',
        featured: false,
    },
    {
        id: 'data-mesh-architecture',
        title: 'Data Mesh: The Future of Data Architecture',
        excerpt: 'Understanding data mesh architecture and how it can transform your data strategy.',
        category: 'Data & Analytics',
        author: 'Dr. Sarah Chen',
        date: 'Nov 20, 2024',
        readTime: '9 min read',
        featured: false,
    },
    {
        id: 'saas-performance-optimization',
        title: 'Optimizing SaaS Application Performance',
        excerpt: 'Advanced techniques for improving the performance and scalability of SaaS applications.',
        category: 'SaaS Development',
        author: 'Michael Roberts',
        date: 'Nov 15, 2024',
        readTime: '7 min read',
        featured: false,
    },
];

const categories = [
    'All',
    'AI & Machine Learning',
    'System Architecture',
    'Cloud & DevOps',
    'Cybersecurity',
    'Data & Analytics',
    'SaaS Development',
];

export default function InsightsPage() {
    const featuredArticles = articles.filter((a) => a.featured);
    const regularArticles = articles.filter((a) => !a.featured);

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
                            <NewspaperIcon className="w-4 h-4" />
                            Insights
                        </motion.div>
                        <h1 className="mb-6">
                            Tech <span className="gradient-text">Insights & Ideas</span>
                        </h1>
                        <p className="text-xl text-[var(--text-secondary)]">
                            Expert perspectives on technology trends, best practices,
                            and innovations shaping the digital landscape.
                        </p>
                    </ScrollAnimation>
                </div>
            </section>

            {/* Categories */}
            <section className="py-8 bg-white border-y border-[var(--border-color)] sticky top-20 z-40">
                <div className="container-custom">
                    <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
                        {categories.map((category, index) => (
                            <motion.button
                                key={category}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${index === 0
                                        ? 'bg-[var(--primary)] text-white'
                                        : 'bg-[var(--background)] text-[var(--text-secondary)] hover:bg-[var(--primary)]/10 hover:text-[var(--primary)]'
                                    }`}
                            >
                                {category}
                            </motion.button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Articles */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <ScrollAnimation className="mb-12">
                        <h2 className="text-2xl font-bold">Featured Articles</h2>
                    </ScrollAnimation>

                    <div className="grid md:grid-cols-2 gap-8">
                        {featuredArticles.map((article, index) => (
                            <motion.article
                                key={article.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group"
                            >
                                <Link href={`/insights/${article.id}`} className="block">
                                    <div className="card h-full hover:border-[var(--primary)]">
                                        {/* Image Placeholder */}
                                        <div className="h-48 rounded-xl bg-gradient-to-br from-[var(--primary)]/20 to-[var(--accent)]/20 mb-6 flex items-center justify-center">
                                            <NewspaperIcon className="w-16 h-16 text-[var(--primary)]/30" />
                                        </div>

                                        {/* Category */}
                                        <span className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--primary)]/10 text-[var(--primary)]">
                                            {article.category}
                                        </span>

                                        {/* Title */}
                                        <h3 className="text-xl font-bold mt-4 mb-3 group-hover:text-[var(--primary)] transition-colors">
                                            {article.title}
                                        </h3>

                                        {/* Excerpt */}
                                        <p className="text-[var(--text-secondary)] mb-4">
                                            {article.excerpt}
                                        </p>

                                        {/* Meta */}
                                        <div className="flex items-center gap-4 text-sm text-[var(--text-secondary)]">
                                            <span>{article.author}</span>
                                            <span className="flex items-center gap-1">
                                                <CalendarIcon className="w-4 h-4" />
                                                {article.date}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <ClockIcon className="w-4 h-4" />
                                                {article.readTime}
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* All Articles */}
            <section className="section-padding">
                <div className="container-custom">
                    <ScrollAnimation className="mb-12">
                        <h2 className="text-2xl font-bold">All Articles</h2>
                    </ScrollAnimation>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {regularArticles.map((article, index) => (
                            <motion.article
                                key={article.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group"
                            >
                                <Link href={`/insights/${article.id}`} className="block">
                                    <div className="card h-full hover:border-[var(--primary)]">
                                        {/* Category */}
                                        <span className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--primary)]/10 text-[var(--primary)]">
                                            {article.category}
                                        </span>

                                        {/* Title */}
                                        <h3 className="text-lg font-bold mt-4 mb-3 group-hover:text-[var(--primary)] transition-colors">
                                            {article.title}
                                        </h3>

                                        {/* Excerpt */}
                                        <p className="text-[var(--text-secondary)] text-sm mb-4">
                                            {article.excerpt}
                                        </p>

                                        {/* Meta */}
                                        <div className="flex items-center justify-between text-xs text-[var(--text-secondary)] pt-4 border-t border-[var(--border-color)]">
                                            <span>{article.date}</span>
                                            <span>{article.readTime}</span>
                                        </div>
                                    </div>
                                </Link>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter CTA */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] rounded-3xl p-12 text-white text-center">
                        <ScrollAnimation>
                            <h2 className="text-white mb-4">Stay Updated</h2>
                            <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
                                Subscribe to our newsletter for the latest insights, tips, and industry trends.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="flex-grow px-4 py-3 rounded-xl text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-white/50"
                                />
                                <button className="px-6 py-3 bg-white text-[var(--primary)] font-semibold rounded-xl hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
                                    Subscribe
                                    <ArrowRightIcon className="w-4 h-4" />
                                </button>
                            </div>
                        </ScrollAnimation>
                    </div>
                </div>
            </section>
        </div>
    );
}
