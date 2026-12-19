import './globals.css';
import { Poppins, Public_Sans } from 'next/font/google';
import Header from '../components/Header';
import Footer from '../components/Footer';
import JsonLd from '../components/JsonLd';
import WhatsAppFloat from '../components/WhatsAppFloat';
import { site } from '../lib/site';
import { orgLd, websiteLd } from '../lib/seo';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

const publicSans = Public_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-public',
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
  themeColor: '#ffffff',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${publicSans.variable}`}>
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
