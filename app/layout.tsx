import './globals.css';
import { Poppins } from 'next/font/google';
import type { ReactNode } from 'react';

const poppins = Poppins({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={poppins.variable}>
      <body className="font-sans bg-gray-50">
        <div className="min-h-screen flex">{children}</div>
      </body>
    </html>
  );
}