import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Nabil Al Faatir | Portfolio',
  description: 'Portofolio Profesional Nabil Al Faatir — Mobile Developer',
  metadataBase: new URL('https://nabilalfaatir.vercel.app'),
  openGraph: {
    title: 'Nabil Al Faatir | Portfolio',
    description: 'Portofolio Profesional Nabil Al Faatir — Mobile Developer',
    type: 'website',
    locale: 'id_ID',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nabil Al Faatir | Portfolio',
    description: 'Portofolio Profesional Nabil Al Faatir — Mobile Developer',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={cn('dark scroll-smooth', inter.variable)}>
      <head>
        {/* Preconnect to Vercel Blob CDN for profile images */}
        <link rel="preconnect" href="https://public.blob.vercel-storage.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Favicon — use correct MIME type */}
        <link rel="icon" type="image/jpeg" href="/favicon.jpeg" />
        <link rel="apple-touch-icon" href="/favicon.jpeg" />
      </head>
      <body className={cn(inter.className, 'antialiased bg-background text-foreground')}>
        {children}
      </body>
    </html>
  );
}
