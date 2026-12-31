import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://muhammadhaseeb.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'HASEEB.AI — Muhammad Haseeb | AI / ML Engineer & Full-Stack Developer',
    template: '%s | HASEEB.AI',
  },
  description:
    'Muhammad Haseeb — AI/ML Engineer building production-grade RAG systems, LLM agents, FastAPI backends, and full-stack Next.js AI products. 40% latency reduction & 10× API scaling.',
  keywords: [
    'Muhammad Haseeb',
    'AI Engineer',
    'Machine Learning Engineer',
    'RAG Systems',
    'LangChain',
    'FAISS',
    'FastAPI',
    'Next.js',
    'Full-Stack AI Developer',
  ],
  authors: [{ name: 'Muhammad Haseeb', url: 'https://github.com/MuhammadHaseeb54' }],
  creator: 'Muhammad Haseeb',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'HASEEB.AI',
    title: 'HASEEB.AI — Muhammad Haseeb | AI / ML Engineer',
    description:
      'Production-grade RAG systems, LLM agents, 40% faster ML inference, FastAPI & Next.js full-stack builds.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HASEEB.AI — Muhammad Haseeb | AI / ML Engineer',
    description:
      'Production-grade RAG systems, LLM agents, FastAPI backends & Next.js AI products.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
