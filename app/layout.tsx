import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Swiggit - Multi-Organization Git Manager for VS Code',
  description: 'Never commit with the wrong Git identity again. Per-project identity management for freelancers and contractors. Free VS Code extension.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
