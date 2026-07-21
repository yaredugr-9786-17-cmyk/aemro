import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'AEMRO - Find Trusted Tutors Across Ethiopia',
  description: 'Connect with qualified tutors. Developing Minds. Building Futures.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-dark text-white">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
