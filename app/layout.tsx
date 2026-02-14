import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ShopHub - Modern E-Commerce Platform',
  description: 'Demonstrasi teknik rendering Next.js: SSR, CSR, dan SSG',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen bg-gray-50">
          {children}
        </main>
        <footer className="bg-gray-800 text-white py-8 mt-12">
          <div className="container mx-auto px-4 text-center">
            <p>© 2026 ShopHub. Tugas Pengembangan Aplikasi Berbasis Platform.</p>
            <p className="text-sm text-gray-400 mt-2">
              Implementasi SSR, CSR, SSG dengan Next.js
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
