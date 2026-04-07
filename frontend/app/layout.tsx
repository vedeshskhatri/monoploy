import type { Metadata } from 'next';
import '../tailwind.css';

export const metadata: Metadata = {
  title: 'Monopoly Online - Premium Multiplayer Board Game',
  description:
    'Play multiplayer Monopoly-style board game online with friends. Real-time trading, AI players, and premium glassmorphism UI.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="theme-color" content="#0f172a" />
      </head>
      <body className="dark-mode">
        {children}
      </body>
    </html>
  );
}
