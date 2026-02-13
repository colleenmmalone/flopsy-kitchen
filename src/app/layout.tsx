import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import '../styles/tailwind.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  title: "Flopsy's Kitchen - Learn Cooking from Your Adorable Bunny Chef",
  description: 'Delicious, tested recipes taught by Flopsy the bunny chef. 127 recipes, 50,000+ students, and counting. Make cooking fun and achievable.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Crimson+Text:wght@400;600;700&display=swap"
          rel="stylesheet"
        />

        {/* <script type="module" async src="https://static.rocket.new/rocket-web.js?_cfg=https%3A%2F%2Fflopsykitc7726back.builtwithrocket.new&_be=https%3A%2F%2Fappanalytics.rocket.new&_v=0.1.17" /> */}
        {/* <script type="module" defer src="https://static.rocket.new/rocket-shot.js?v=0.0.2" /> */}
        </head>
      <body className={`${jakarta.variable} font-jakarta`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}