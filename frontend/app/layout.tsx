import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import { SEO } from '@/components/seo/seo';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'CreaMod3D - Accueil',
    template: '%s | CreaMod3D',
  },
  description: 'Une plateforme pour créer, partager et vendre des modèles 3D.',
  keywords: ['3D', 'modèles', 'création', 'impression 3D', 'design'],
  authors: [{ name: 'CreaMod3D' }],
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://creamod3d.com',
    siteName: 'CreaMod3D',
    title: 'CreaMod3D - Plateforme de modèles 3D',
    description: 'Créez, partagez et vendez vos modèles 3D.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'CreaMod3D',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CreaMod3D',
    description: 'Créez, partagez et vendez vos modèles 3D.',
    images: ['/og-image.png'],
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
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className}>
        <SEO />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
