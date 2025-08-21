import './globals.css';
import { ThemeProvider } from '@/context/ThemeProvider';
import Layout from '@/components/Layout';

export const metadata = { title: process.env.NEXT_PUBLIC_SITE_NAME ?? 'SportsMatch' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <ThemeProvider>
          <Layout>{children}</Layout>
        </ThemeProvider>
      </body>
    </html>
  );
}
