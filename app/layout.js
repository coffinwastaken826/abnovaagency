import './globals.css';
import { Playfair_Display, Archivo } from 'next/font/google';
import Header from '../components/Header';
import Footer from '../components/Footer';
import JsonLd from '../components/JsonLd';
import WhatsAppFloat from '../components/WhatsAppFloat';
import { site } from '../lib/site';
import { orgLd, websiteLd } from '../lib/seo';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-archivo',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: 'Abnova Agency | Digital Marketing That Grows Brands',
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
  themeColor: '#f8ecd9',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${archivo.variable}`}>
      <body>
        <JsonLd data={orgLd} />
        <JsonLd data={websiteLd} />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
