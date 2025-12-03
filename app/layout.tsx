import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import { getServerSession } from 'next-auth';
import { authOptions } from './api/auth/[...nextauth]/route';
import SessionProvider from '@/components/SessionProvider';

export const metadata: Metadata = {
  title: 'ComputerSets - Platforma zestawów komputerowych',
  description: 'Przeglądaj, oceniaj i udostępniaj zestawy komputerowe',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  return (
    <html lang="pl">
      <body>
        <SessionProvider session={session}>
          <Header />
          <main className="min-h-screen bg-gray-50">{children}</main>
        </SessionProvider>
      </body>
    </html>
  );
}
