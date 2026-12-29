import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ThemeProvider from '@/components/providers/ThemeProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Santhosh Parampottupadam | AI Researcher, PhD',
  description:
    'Santhosh Parampottupadam is an AI researcher specializing in medical AI. He completed his PhD at the University of Heidelberg in May 2026, conducting research at DKFZ.',
  keywords: [
    'AI Researcher',
    'Federated Learning',
    'Privacy-Preserving AI',
    'DKFZ',
    'Medical AI',
    'PhD',
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
