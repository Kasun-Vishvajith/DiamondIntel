import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Diamond Intel - Price Prediction',
  description: 'Predict diamond price from specs using advanced ML models. Buyer and seller ranges available.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased flex flex-col min-h-screen relative">
        <Navbar />
        <main className="flex-1 w-full relative z-10 flex flex-col">
          {children}
        </main>
        <Footer />
        {/* Glow ambient background effects */}
        <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-sky-600/10 blur-[120px] pointer-events-none z-0"></div>
        <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none z-0"></div>
      </body>
    </html>
  );
}
