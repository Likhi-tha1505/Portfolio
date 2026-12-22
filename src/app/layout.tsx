import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LIKHITHA.OS — A Universe of Ideas',
  description:
    'LIKHITHA.OS — Personal Universe Portfolio of Sai Likhitha, Artificial Intelligence & Data Science student.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Orbitron:wght@500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="bg-surface text-on-surface font-body antialiased selection:bg-secondary/40 selection:text-on-surface min-h-screen">
        {children}
      </body>
    </html>
  );
}
