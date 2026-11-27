import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Nabil Al Faatir | Portfolio',
  description: 'Portofolio Profesional Nabil Al Faatir',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={cn('dark scroll-smooth', inter.variable)}>
      <head>
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon.jpeg" />
        <link rel="icon" type="image/png" sizes="48x48" href="/favicon.jpeg" />
        <link rel="apple-touch-icon" href="/favicon.jpeg" />
      </head>
      <body className={cn(inter.className, 'font-body antialiased bg-background text-foreground')}>
        {children}
      </body>
    </html>
  );
}
