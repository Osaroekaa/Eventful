import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '@/components/layout/Providers';
import { Header } from '@/components/layout/Header';

export const metadata: Metadata = {
  title: 'Eventful',
  description: 'Find events in Nigeria and get your tickets.',
};

// Wrap every page in shared providers and display the common site header.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Header />
          {children}
        </Providers>
      </body>
    </html>
  );
}