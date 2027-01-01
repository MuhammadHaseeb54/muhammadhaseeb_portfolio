import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import { AskHaseebAI } from '@/components/AskHaseebAI';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { ThemeProvider } from '@/components/ThemeProvider';
import { PROFILE } from '@/data/portfolio';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://muhammadhaseeb.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.brand} — ${PROFILE.name} | ${PROFILE.role}`,
    template: `%s | ${PROFILE.brand}`,
  },
  description:
    'Portfolio of Muhammad Haseeb (HASEEB.AI), an AI / Machine Learning Engineer in Pakistan specializing in Artificial Intelligence, Machine Learning, Generative AI, LLMs, RAG, and NLP.',
  keywords: [
    'Muhammad Haseeb',
    'HASEEB.AI',
    'AI Engineer',
    'Machine Learning Engineer',
    'Generative AI',
    'LLMs',
    'RAG',
    'NLP',
    'FastAPI',
    'FAISS',
    'Pakistan',
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.github }],
  creator: PROFILE.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: PROFILE.brand,
    title: `${PROFILE.brand} — ${PROFILE.name} | ${PROFILE.role}`,
    description:
      'Building Intelligent AI Systems & GenAI Applications — RAG, LLMs, NLP, FastAPI, and applied Machine Learning.',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PROFILE.brand} — ${PROFILE.name} | ${PROFILE.role}`,
    description:
      'AI / Machine Learning Engineer focused on Generative AI, LLMs, RAG pipelines, NLP, and AI-powered applications.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased selection:bg-blue-500/25 selection:text-blue-900 dark:selection:text-cyan-200">
        <ThemeProvider>
          <div className="aurora-backdrop" aria-hidden="true" />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <AskHaseebAI />
        </ThemeProvider>
      </body>
    </html>
  );
}
