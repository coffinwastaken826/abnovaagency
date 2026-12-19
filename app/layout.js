import './globals.css';
import { Archivo, Inter } from 'next/font/google';
import Header from '../components/Header';
import Footer from '../components/Footer';
import JsonLd from '../components/JsonLd';
import WhatsAppFloat from '../components/WhatsAppFloat';
import Reveal from '../components/Reveal';
import { site } from '../lib/site';
import { orgLd, websiteLd } from '../lib/seo';

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['600', '700', '800', '900'],
  variable: '--font-archivo',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: 'Digital Marketing Agency | Abnova Agency',
  description: site.description,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
};

export const viewport = {
  themeColor: '#0d0d10',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable}`}>
      <body>
        <JsonLd data={orgLd} />
        <JsonLd data={websiteLd} />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
        <Reveal />
      </body>
    </html>
  );
}
