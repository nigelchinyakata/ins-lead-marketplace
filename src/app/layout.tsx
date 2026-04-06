import type { Metadata } from 'next';
import { Providers } from '@/components/providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'InsurLeads — Insurance Lead Marketplace',
  description:
    'Purchase high-quality, verified insurance leads. Auto, home, life, health, and commercial leads delivered instantly.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
