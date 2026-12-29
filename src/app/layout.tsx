import type { Metadata } from 'next';
import { Fraunces } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ThemeProvider from '@/components/providers/ThemeProvider';
import { profile } from '@/data/profile';

const display = Fraunces({ subsets: ['latin'], weight: '400', variable: '--display' });
const sans = localFont({ src: './fonts/GeistVF.woff', weight: '100 900', variable: '--sans' });
const mono = localFont({ src: './fonts/GeistMonoVF.woff', weight: '100 900', variable: '--mono' });

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.title}`,
  description:
    `${profile.name} explores how AI agents can work together, learn from one another, and act on people’s behalf across finance, healthcare, and beyond.`,
  keywords: [
    'AI Researcher',
    'Interactive AI',
    'AI Agents',
    'Knowledge Graphs',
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
      <body className={`${display.variable} ${sans.variable} ${mono.variable} antialiased`}>
        <ThemeProvider>
          <a className="skip" href="#main">Skip to content</a>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
