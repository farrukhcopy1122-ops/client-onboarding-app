import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Client Onboarding App',
  description: 'Minimal client onboarding app for an accounting firm',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100">{children}</body>
    </html>
  );
}
