import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeftIcon, HomeIcon } from '@heroicons/react/24/outline';

export const metadata: Metadata = {
    title: 'Privacy Policy | SK Digi Solutions',
    description: 'Privacy Policy for SK Digi Solutions - Learn how we collect, use, and protect your personal information.',
};

export default function PrivacyPage() {
    return (
        <div className="pt-24 pb-16">
            <div className="container-custom max-w-4xl">
                {/* Header */}
                <div className="mb-12">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-[var(--primary)] hover:underline mb-6"
                    >
                        <ArrowLeftIcon className="w-4 h-4" />
                        Back to Home
                    </Link>
                    <h1 className="mb-4">Privacy <span className="gradient-text">Policy</span></h1>
                    <p className="text-[var(--text-secondary)]">Last updated: December 2024</p>
                </div>

                {/* Content */}
                <div className="prose prose-lg max-w-none space-y-8">
                    <section>
                        <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
                        <p className="text-[var(--text-secondary)] mb-4">
                            At SK Digi Solutions (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), we are committed to protecting your privacy.
                            This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you
                            visit our website or use our services.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">2. Information We Collect</h2>
                        <p className="text-[var(--text-secondary)] mb-4">We may collect the following types of information:</p>
                        <ul className="list-disc pl-6 space-y-2 text-[var(--text-secondary)]">
                            <li><strong>Personal Information:</strong> Name, email address, phone number, company name</li>
                            <li><strong>Usage Data:</strong> Browser type, IP address, pages visited, time spent on pages</li>
                            <li><strong>Cookies:</strong> We use cookies to enhance your browsing experience</li>
                            <li><strong>Communication Data:</strong> Messages you send through our contact form</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">3. How We Use Your Information</h2>
                        <p className="text-[var(--text-secondary)] mb-4">We use the information we collect to:</p>
                        <ul className="list-disc pl-6 space-y-2 text-[var(--text-secondary)]">
                            <li>Provide, maintain, and improve our services</li>
                            <li>Respond to your inquiries and provide customer support</li>
                            <li>Send you updates, newsletters, and marketing communications</li>
                            <li>Analyze usage patterns to enhance user experience</li>
                            <li>Comply with legal obligations</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">4. Data Security</h2>
                        <p className="text-[var(--text-secondary)]">
                            We implement industry-standard security measures to protect your personal information.
                            However, no method of transmission over the Internet is 100% secure, and we cannot
                            guarantee absolute security.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">5. Third-Party Services</h2>
                        <p className="text-[var(--text-secondary)]">
                            We may use third-party services for analytics, payment processing, and other functions.
                            These services have their own privacy policies, and we encourage you to review them.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">6. Your Rights</h2>
                        <p className="text-[var(--text-secondary)] mb-4">You have the right to:</p>
                        <ul className="list-disc pl-6 space-y-2 text-[var(--text-secondary)]">
                            <li>Access the personal information we hold about you</li>
                            <li>Request correction of inaccurate data</li>
                            <li>Request deletion of your data</li>
                            <li>Opt-out of marketing communications</li>
                            <li>Lodge a complaint with a supervisory authority</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">7. Contact Us</h2>
                        <p className="text-[var(--text-secondary)]">
                            If you have any questions about this Privacy Policy, please contact us at:
                        </p>
                        <p className="text-[var(--text-secondary)] mt-2">
                            <strong>Email:</strong> privacy@skdigi.com<br />
                            <strong>Address:</strong> 123 Tech Hub Street, Silicon Valley, CA 94025
                        </p>
                    </section>
                </div>

                {/* Return to Home */}
                <div className="mt-16 pt-8 border-t border-[var(--border-color)] text-center">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--primary)] text-white font-semibold rounded-xl hover:bg-[var(--primary-dark)] transition-colors"
                    >
                        <HomeIcon className="w-5 h-5" />
                        Return to Home Page
                    </Link>
                </div>
            </div>
        </div>
    );
}
