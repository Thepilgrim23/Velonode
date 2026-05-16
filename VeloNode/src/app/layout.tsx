import './styles/globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Providers from '@/lib/providers';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'VeloNode | Premium Web3 Fintech',
  description: 'VeloNode is a cinematic Web3 fintech platform with fiat rails, live analytics, and premium glassmorphism UI.',
  metadataBase: new URL('https://velonode.app')
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-[#0b0f19] text-white">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
