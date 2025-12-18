'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import HeroSection from '@/components/HeroSection';
import FeatureCard from '@/components/FeatureCard';
import ScrollAnimation from '@/components/ScrollAnimation';
import {
  CpuChipIcon,
  CloudIcon,
  ShieldCheckIcon,
  ChartBarIcon,
  CubeTransparentIcon,
  CommandLineIcon,
  MegaphoneIcon,
} from '@heroicons/react/24/outline';

const features = [
  {
    title: 'SaaS Development',
    description: 'Build scalable, multi-tenant SaaS applications with modern architectures and seamless user experiences.',
    icon: <CubeTransparentIcon className="w-7 h-7" />,
  },
  {
    title: 'AI & Machine Learning',
    description: 'Leverage cutting-edge AI to automate processes, gain insights, and create intelligent applications.',
    icon: <CpuChipIcon className="w-7 h-7" />,
  },
  {
    title: 'Cloud & DevOps',
    description: 'Design and implement robust cloud infrastructure with CI/CD pipelines and automated deployments.',
    icon: <CloudIcon className="w-7 h-7" />,
  },
  {
    title: 'Cybersecurity',
    description: 'Protect your digital assets with comprehensive security assessments and implementation strategies.',
    icon: <ShieldCheckIcon className="w-7 h-7" />,
  },
];

const services = [
  {
    title: 'SaaS & Product Development',
    description: 'End-to-end product development from ideation to launch, with focus on scalability and user experience.',
    href: '/services#saas',
    icon: <CubeTransparentIcon className="w-6 h-6" />,
  },
  {
    title: 'System Architecture',
    description: 'Design robust, scalable system architectures that grow with your business needs.',
    href: '/services#architecture',
    icon: <CommandLineIcon className="w-6 h-6" />,
  },
  {
    title: 'AI & Machine Learning',
    description: 'Implement intelligent solutions using the latest AI and ML technologies.',
    href: '/services#ai',
    icon: <CpuChipIcon className="w-6 h-6" />,
  },
  {
    title: 'Cloud & DevOps',
    description: 'Build and manage cloud infrastructure with automated deployment pipelines.',
    href: '/services#cloud',
    icon: <CloudIcon className="w-6 h-6" />,
  },
  {
    title: 'Data & Analytics',
    description: 'Transform raw data into actionable insights with modern analytics solutions.',
    href: '/services#data',
    icon: <ChartBarIcon className="w-6 h-6" />,
  },
  {
    title: 'Digital Marketing & SEO',
    description: 'Grow your business with Google Ads, Facebook Ads, and SEO optimization strategies.',
    href: '/services#marketing',
    icon: <MegaphoneIcon className="w-6 h-6" />,
  },
];

const testimonials = [
  {
    quote: "SK Digi Solutions transformed our legacy systems into a modern, scalable platform. Their expertise in cloud architecture is unmatched.",
    author: "Sarah Johnson",
    role: "CTO, TechVentures Inc.",
  },
  {
    quote: "The AI solutions they implemented increased our operational efficiency by 40%. Highly recommend their team.",
    author: "Michael Chen",
    role: "VP Engineering, DataFlow Systems",
  },
  {
    quote: "Professional, innovative, and always delivering beyond expectations. A true partner in digital transformation.",
    author: "Emily Rodriguez",
    role: "CEO, NextGen Retail",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title="Transform Your Vision Into Digital Reality"
        subtitle="Digital Excellence"
        description="We craft innovative digital solutions that drive business growth. From SaaS platforms to AI-powered applications, we turn complex challenges into elegant solutions."
        primaryCTA={{ text: 'Start Your Project', href: '/contact' }}
        secondaryCTA={{ text: 'Explore Services', href: '/services' }}
      />

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <ScrollAnimation className="text-center mb-16">
            <h2 className="mb-4">Why Choose <span className="gradient-text">SK Digi Solutions</span></h2>
            <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
              We combine technical excellence with strategic thinking to deliver solutions that make a real impact.
            </p>
          </ScrollAnimation>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding">
        <div className="container-custom">
          <ScrollAnimation className="text-center mb-16">
            <h2 className="mb-4">Our <span className="gradient-text">Services</span></h2>
            <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
              Comprehensive digital services tailored to accelerate your business growth.
            </p>
          </ScrollAnimation>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link href={service.href} className="block card group h-full">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center mb-4 text-white group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <h3 className="text-lg font-bold mb-2 group-hover:text-[var(--primary)] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-[var(--text-secondary)] text-sm">
                    {service.description}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-[var(--primary)] font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Learn More</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <ScrollAnimation className="text-center mb-16">
            <h2 className="mb-4">What Our <span className="gradient-text">Clients Say</span></h2>
            <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
              Don&apos;t just take our word for it. Here&apos;s what industry leaders say about working with us.
            </p>
          </ScrollAnimation>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative p-8 rounded-2xl bg-gradient-to-br from-[var(--primary)]/5 to-[var(--accent)]/5 border border-[var(--border-color)]"
              >
                <svg className="w-10 h-10 text-[var(--primary)]/20 mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-[var(--text-secondary)] mb-6 italic">
                  &quot;{testimonial.quote}&quot;
                </p>
                <div>
                  <p className="font-semibold text-[var(--text-primary)]">{testimonial.author}</p>
                  <p className="text-sm text-[var(--text-secondary)]">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]" />

        <div className="container-custom relative z-10">
          <ScrollAnimation className="text-center text-white">
            <h2 className="mb-4 text-white">Ready to Transform Your Business?</h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
              Let&apos;s discuss how we can help you achieve your digital goals.
              Schedule a free consultation with our experts.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link
                href="/contact"
                className="inline-flex items-center px-8 py-4 bg-white text-[var(--primary)] font-semibold rounded-xl hover:bg-gray-100 transition-colors shadow-lg"
              >
                Get Started
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/case-studies"
                className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white/10 transition-colors"
              >
                View Our Work
              </Link>
            </div>
          </ScrollAnimation>
        </div>
      </section>
    </>
  );
}
