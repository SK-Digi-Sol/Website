import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeftIcon, HomeIcon } from '@heroicons/react/24/outline';

export const metadata: Metadata = {
    title: 'Terms & Conditions | SK Digi Solutions',
    description: 'Terms and Conditions for SK Digi Solutions - Read our terms of service and usage policies.',
};

export default function TermsPage() {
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
                    <h1 className="mb-4">Terms & <span className="gradient-text">Conditions</span></h1>
                    <p className="text-[var(--text-secondary)]">Last updated: December 2024</p>
                </div>

                {/* Content */}
                <div className="prose prose-lg max-w-none space-y-8">
                    <section>
                        <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
                        <p className="text-[var(--text-secondary)]">
                            By accessing and using the SK Digi Solutions website and services, you agree to be bound by these
                            Terms and Conditions. If you do not agree with any part of these terms, please do not use our services.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">2. Services</h2>
                        <p className="text-[var(--text-secondary)] mb-4">
                            SK Digi Solutions provides digital transformation services including but not limited to:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-[var(--text-secondary)]">
                            <li>SaaS and Product Development</li>
                            <li>System Architecture Design</li>
                            <li>AI and Machine Learning Solutions</li>
                            <li>Cloud Infrastructure and DevOps</li>
                            <li>Data Analytics and Business Intelligence</li>
                            <li>Cybersecurity Services</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">3. Client Responsibilities</h2>
                        <p className="text-[var(--text-secondary)] mb-4">As a client, you agree to:</p>
                        <ul className="list-disc pl-6 space-y-2 text-[var(--text-secondary)]">
                            <li>Provide accurate and complete information</li>
                            <li>Cooperate with our team during project execution</li>
                            <li>Make timely payments as agreed in the contract</li>
                            <li>Provide necessary access and resources for project completion</li>
                            <li>Review and approve deliverables within agreed timeframes</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">4. Intellectual Property</h2>
                        <p className="text-[var(--text-secondary)]">
                            Unless otherwise specified in a separate agreement, all intellectual property created during
                            the course of our services will be transferred to the client upon full payment. SK Digi Solutions
                            retains the right to use anonymized project examples for portfolio and marketing purposes.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">5. Confidentiality</h2>
                        <p className="text-[var(--text-secondary)]">
                            We maintain strict confidentiality regarding all client information and project details.
                            We will not share your proprietary information with third parties without your explicit consent,
                            except as required by law.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">6. Limitation of Liability</h2>
                        <p className="text-[var(--text-secondary)]">
                            SK Digi Solutions shall not be liable for any indirect, incidental, special, consequential,
                            or punitive damages resulting from your use of our services. Our total liability shall not
                            exceed the amount paid for the specific service in question.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">7. Termination</h2>
                        <p className="text-[var(--text-secondary)]">
                            Either party may terminate a project agreement with written notice as specified in the
                            individual contract. Upon termination, the client shall pay for all work completed up to
                            the termination date.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">8. Dispute Resolution</h2>
                        <p className="text-[var(--text-secondary)]">
                            Any disputes arising from these terms or our services shall first be attempted to be resolved
                            through good-faith negotiation. If unresolved, disputes shall be submitted to binding arbitration
                            in accordance with the laws of California, United States.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">9. Changes to Terms</h2>
                        <p className="text-[var(--text-secondary)]">
                            We reserve the right to modify these Terms and Conditions at any time. Changes will be
                            effective immediately upon posting to our website. Continued use of our services after
                            changes constitutes acceptance of the modified terms.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">10. Contact Information</h2>
                        <p className="text-[var(--text-secondary)]">
                            For questions about these Terms and Conditions, please contact us at:
                        </p>
                        <p className="text-[var(--text-secondary)] mt-2">
                            <strong>Email:</strong> legal@skdigi.com<br />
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
