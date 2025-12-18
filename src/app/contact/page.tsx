'use client';

import { motion } from 'framer-motion';
import ScrollAnimation from '@/components/ScrollAnimation';
import ContactForm from '@/components/ContactForm';
import {
    EnvelopeIcon,
    PhoneIcon,
    MapPinIcon,
    ClockIcon,
    ChatBubbleLeftRightIcon,
} from '@heroicons/react/24/outline';

const contactInfo = [
    {
        icon: <EnvelopeIcon className="w-6 h-6" />,
        title: 'Email Us',
        details: ['contact@skdigi.com', 'support@skdigi.com'],
    },
    {
        icon: <PhoneIcon className="w-6 h-6" />,
        title: 'Call Us',
        details: ['+1 (555) 123-4567', '+1 (555) 987-6543'],
    },
    {
        icon: <MapPinIcon className="w-6 h-6" />,
        title: 'Visit Us',
        details: ['123 Tech Hub Street', 'Silicon Valley, CA 94025'],
    },
    {
        icon: <ClockIcon className="w-6 h-6" />,
        title: 'Office Hours',
        details: ['Mon - Fri: 9AM - 6PM PST', 'Sat - Sun: Closed'],
    },
];

const faqs = [
    {
        question: 'How long does a typical project take?',
        answer: 'Project timelines vary based on complexity. A simple MVP might take 8-12 weeks, while enterprise solutions can take 4-6 months or more.',
    },
    {
        question: 'What is your development process?',
        answer: 'We follow an agile methodology with regular sprints, demos, and feedback loops to ensure alignment with your vision.',
    },
    {
        question: 'Do you offer ongoing support?',
        answer: 'Yes, we offer various support tiers including 24/7 support, regular maintenance, and continuous improvement services.',
    },
    {
        question: 'How do you handle project communication?',
        answer: 'We use tools like Slack, Jira, and regular video calls to keep you updated on progress and address any concerns promptly.',
    },
];

export default function ContactPage() {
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
                            <EnvelopeIcon className="w-4 h-4" />
                            Contact Us
                        </motion.div>
                        <h1 className="mb-6">
                            Let&apos;s Build Something <span className="gradient-text">Amazing Together</span>
                        </h1>
                        <p className="text-xl text-[var(--text-secondary)]">
                            Have a project in mind? We&apos;d love to hear about it.
                            Reach out and let&apos;s start a conversation.
                        </p>
                    </ScrollAnimation>
                </div>
            </section>

            {/* Contact Form & Info Section */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-16">
                        {/* Contact Form */}
                        <div>
                            <ScrollAnimation>
                                <h2 className="text-2xl font-bold mb-8">Send Us a Message</h2>
                            </ScrollAnimation>
                            <ContactForm />
                        </div>

                        {/* Contact Info & Animation */}
                        <div>
                            {/* Animated Visual */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.2 }}
                                className="h-64 mb-8 flex items-center justify-center relative"
                            >
                                {/* Glow background */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/10 to-[var(--accent)]/10 rounded-3xl blur-2xl" />

                                {/* Animated Icon Container */}
                                <motion.div
                                    animate={{ y: [-5, 5, -5] }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                    className="relative z-10 w-32 h-32 rounded-3xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center shadow-2xl"
                                >
                                    <ChatBubbleLeftRightIcon className="w-16 h-16 text-white" />
                                </motion.div>

                                {/* Floating decorations */}
                                <motion.div
                                    animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute top-4 right-1/4 w-8 h-8 rounded-lg bg-[var(--primary)]/20"
                                />
                                <motion.div
                                    animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
                                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute bottom-4 left-1/4 w-6 h-6 rounded-full bg-[var(--accent)]/20"
                                />
                            </motion.div>

                            {/* Contact Cards */}
                            <div className="grid sm:grid-cols-2 gap-4">
                                {contactInfo.map((info, index) => (
                                    <motion.div
                                        key={info.title}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        className="card"
                                    >
                                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center mb-4 text-white">
                                            {info.icon}
                                        </div>
                                        <h3 className="font-bold mb-2">{info.title}</h3>
                                        {info.details.map((detail, i) => (
                                            <p key={i} className="text-sm text-[var(--text-secondary)]">
                                                {detail}
                                            </p>
                                        ))}
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="section-padding">
                <div className="container-custom">
                    <ScrollAnimation className="text-center mb-16">
                        <h2 className="mb-4">Frequently Asked <span className="gradient-text">Questions</span></h2>
                        <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
                            Got questions? We&apos;ve got answers. Here are some common questions we receive.
                        </p>
                    </ScrollAnimation>

                    <div className="max-w-3xl mx-auto space-y-4">
                        {faqs.map((faq, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="card"
                            >
                                <h3 className="font-bold text-lg mb-2">{faq.question}</h3>
                                <p className="text-[var(--text-secondary)]">{faq.answer}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Map Section (Placeholder) */}
            <section className="h-96 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/10 to-[var(--accent)]/10 flex items-center justify-center">
                    <div className="text-center">
                        <MapPinIcon className="w-16 h-16 text-[var(--primary)] mx-auto mb-4" />
                        <p className="text-[var(--text-secondary)]">
                            Interactive map would be displayed here
                        </p>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] rounded-3xl p-12 text-white text-center">
                        <ScrollAnimation>
                            <h2 className="text-white mb-4">Prefer to Schedule a Call?</h2>
                            <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
                                Book a free 30-minute consultation with our experts to discuss your project.
                            </p>
                            <button className="px-8 py-4 bg-white text-[var(--primary)] font-semibold rounded-xl hover:bg-gray-100 transition-colors shadow-lg">
                                Schedule a Meeting
                            </button>
                        </ScrollAnimation>
                    </div>
                </div>
            </section>
        </div>
    );
}
