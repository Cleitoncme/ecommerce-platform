import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Loja em construção | ecommerce-platform',
  description: 'Protótipo local de uma loja virtual independente.',
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
