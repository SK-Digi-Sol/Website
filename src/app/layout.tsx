import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "SK Digi Solutions | Digital Excellence & Innovation",
  description: "Transform your business with cutting-edge SaaS development, AI solutions, cloud infrastructure, and cybersecurity services. Partner with SK Digi Solutions for digital success.",
  keywords: "SaaS, digital solutions, AI, machine learning, cloud, DevOps, cybersecurity, software development",
  authors: [{ name: "SK Digi Solutions" }],
  openGraph: {
    title: "SK Digi Solutions | Digital Excellence & Innovation",
    description: "Transform your business with cutting-edge digital solutions",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
