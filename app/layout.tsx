import 'api/globals.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Vito Music Collection - 535240154',
  description: 'Proyek Next.js, Typescript, Bootstrap, dan Prisma untuk Music Collection App.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body style={{ backgroundColor: '#181818' }}>{children}</body>
    </html>
  );
}