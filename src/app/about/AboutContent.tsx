'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import ScrollAnimation from '@/components/ScrollAnimation';
import {
    LightBulbIcon,
    RocketLaunchIcon,
    UserGroupIcon,
    HeartIcon,
    SparklesIcon,
    TrophyIcon,
} from '@heroicons/react/24/outline';

const values = [
    {
        title: 'Innovation First',
        description: 'We constantly push boundaries and embrace new technologies to deliver cutting-edge solutions.',
        icon: <LightBulbIcon className="w-6 h-6" />,
    },
    {
        title: 'Excellence',
        description: 'We maintain the highest standards in every project, ensuring quality and reliability.',
        icon: <SparklesIcon className="w-6 h-6" />,
    },
    {
        title: 'Collaboration',
        description: 'We work closely with our clients, treating their challenges as our own.',
        icon: <UserGroupIcon className="w-6 h-6" />,
    },
    {
        title: 'Integrity',
        description: 'We build trust through transparency, honesty, and ethical business practices.',
        icon: <HeartIcon className="w-6 h-6" />,
    },
];

const timeline = [
    {
        year: '2020',
        title: 'Foundation',
        description: 'SK Digi Solutions was founded with a vision to democratize access to enterprise-grade digital solutions.',
    },
    {
        year: '2021',
        title: 'Rapid Growth',
        description: 'Expanded our team to 25+ experts and launched our AI & ML practice.',
    },
    {
        year: '2022',
        title: 'Global Reach',
        description: 'Opened international offices and partnered with Fortune 500 companies.',
    },
    {
        year: '2023',
        title: 'Innovation Hub',
        description: 'Launched our R&D center focused on emerging technologies and startups.',
    },
    {
        year: '2024',
        title: 'Industry Leader',
        description: 'Recognized as a top digital transformation partner with 150+ successful projects.',
    },
];

const stats = [
    { value: '150+', label: 'Projects Completed' },
    { value: '50+', label: 'Team Members' },
    { value: '30+', label: 'Countries Served' },
    { value: '99%', label: 'Client Satisfaction' },
];

const team = [
    {
        name: 'Dr. Sarah Chen',
        role: 'Chief Executive Officer',
        bio: 'Former tech lead at Google with 15+ years of experience in software architecture.',
    },
    {
        name: 'Michael Roberts',
        role: 'Chief Technology Officer',
        bio: 'AI/ML specialist with a PhD from MIT and multiple patents in machine learning.',
    },
    {
        name: 'Emily Thompson',
        role: 'VP of Engineering',
        bio: 'Cloud infrastructure expert, previously at AWS and Microsoft Azure.',
    },
    {
        name: 'David Kumar',
        role: 'Head of Product',
        bio: 'Product strategist with experience scaling startups from seed to Series C.',
    },
];

export default function AboutContent() {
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
                            <RocketLaunchIcon className="w-4 h-4" />
                            About Us
                        </motion.div>
                        <h1 className="mb-6">
                            Pioneering <span className="gradient-text">Digital Excellence</span> Since 2020
                        </h1>
                        <p className="text-xl text-[var(--text-secondary)]">
                            We are a team of passionate technologists, designers, and strategists
                            dedicated to transforming businesses through innovative digital solutions.
                        </p>
                    </ScrollAnimation>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-12 bg-white border-y border-[var(--border-color)]">
                <div className="container-custom">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center"
                            >
                                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                                <div className="text-xs md:text-sm text-[var(--text-secondary)]">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        <ScrollAnimation>
                            <h2 className="mb-6">Our <span className="gradient-text">Mission</span></h2>
                            <p className="text-base md:text-lg text-[var(--text-secondary)] mb-6">
                                At SK Digi Solutions, we believe that every business deserves access to
                                world-class digital solutions. Our mission is to bridge the gap between
                                complex technology and business needs, empowering organizations of all
                                sizes to thrive in the digital age.
                            </p>
                            <p className="text-base md:text-lg text-[var(--text-secondary)]">
                                We combine deep technical expertise with strategic thinking to deliver
                                solutions that not only solve today&apos;s challenges but also prepare you
                                for tomorrow&apos;s opportunities.
                            </p>
                        </ScrollAnimation>

                        <ScrollAnimation direction="right">
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/20 to-[var(--accent)]/20 rounded-3xl blur-2xl" />
                                <div className="relative bg-white rounded-3xl p-6 md:p-8 border border-[var(--border-color)] shadow-xl">
                                    <div className="grid grid-cols-2 gap-4 md:gap-6">
                                        {values.map((value) => (
                                            <div key={value.title} className="text-center p-3 md:p-4">
                                                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center mx-auto mb-3 text-white">
                                                    {value.icon}
                                                </div>
                                                <h4 className="font-semibold text-xs md:text-sm">{value.title}</h4>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </ScrollAnimation>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <ScrollAnimation className="text-center mb-12 md:mb-16">
                        <h2 className="mb-4">Our Core <span className="gradient-text">Values</span></h2>
                        <p className="text-base md:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
                            These principles guide everything we do, from how we work with clients to how we build our team.
                        </p>
                    </ScrollAnimation>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                        {values.map((value, index) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="card text-center"
                            >
                                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center mx-auto mb-4 text-white">
                                    {value.icon}
                                </div>
                                <h3 className="text-base md:text-lg font-bold mb-2">{value.title}</h3>
                                <p className="text-xs md:text-sm text-[var(--text-secondary)]">{value.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline Section */}
            <section className="section-padding">
                <div className="container-custom">
                    <ScrollAnimation className="text-center mb-12 md:mb-16">
                        <h2 className="mb-4">Our <span className="gradient-text">Journey</span></h2>
                        <p className="text-base md:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
                            From a small startup to an industry leader, here&apos;s how we&apos;ve grown.
                        </p>
                    </ScrollAnimation>

                    <div className="relative">
                        {/* Timeline Line - hidden on mobile */}
                        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[var(--primary)] to-[var(--accent)] hidden md:block" />

                        <div className="space-y-8 md:space-y-12">
                            {timeline.map((item, index) => (
                                <motion.div
                                    key={item.year}
                                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5 }}
                                    className={`flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                                >
                                    <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} pl-8 md:pl-0`}>
                                        <div className="card inline-block">
                                            <span className="text-sm font-bold text-[var(--primary)]">{item.year}</span>
                                            <h3 className="text-lg md:text-xl font-bold mt-1 mb-2">{item.title}</h3>
                                            <p className="text-[var(--text-secondary)] text-xs md:text-sm">{item.description}</p>
                                        </div>
                                    </div>

                                    <div className="absolute left-2 md:static w-4 h-4 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] border-4 border-white shadow-lg z-10" />

                                    <div className="flex-1 hidden md:block" />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <ScrollAnimation className="text-center mb-12 md:mb-16">
                        <h2 className="mb-4">Meet Our <span className="gradient-text">Leadership</span></h2>
                        <p className="text-base md:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
                            Industry veterans and innovative thinkers driving our vision forward.
                        </p>
                    </ScrollAnimation>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
                        {team.map((member, index) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center"
                            >
                                <div className="w-20 h-20 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] mx-auto mb-4 flex items-center justify-center text-white text-xl md:text-3xl font-bold">
                                    {member.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <h3 className="font-bold text-sm md:text-lg">{member.name}</h3>
                                <p className="text-[var(--primary)] text-xs md:text-sm mb-2">{member.role}</p>
                                <p className="text-[var(--text-secondary)] text-xs md:text-sm hidden sm:block">{member.bio}</p>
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
                        <TrophyIcon className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-6 opacity-80" />
                        <h2 className="text-white mb-4">Ready to Join Our Success Stories?</h2>
                        <p className="text-base md:text-lg text-white/80 max-w-2xl mx-auto mb-8">
                            Let&apos;s discuss how we can help transform your business with our expertise.
                        </p>
                        <a
                            href="/contact"
                            className="inline-flex items-center px-6 md:px-8 py-3 md:py-4 bg-white text-[var(--primary)] font-semibold rounded-xl hover:bg-gray-100 transition-colors shadow-lg"
                        >
                            Start a Conversation
                        </a>
                    </ScrollAnimation>
                </div>
            </section>
        </div>
    );
}
