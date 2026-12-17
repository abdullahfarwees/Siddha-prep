'use client';

import './globals.css';
import Navigation from '@/components/Navigation';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <meta name="theme-color" content="#166534" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="manifest" href="/manifest.json" />
        <title>Siddha Prep - MRB AMO Exam Preparation</title>
        <meta name="description" content="Prepare for MRB Siddha AMO exam with flashcards, quizzes, drug database and more" />
      </head>
      <body className="bg-[#fafaf5] text-gray-900 antialiased">
        <main className="max-w-lg mx-auto min-h-screen">
          {children}
        </main>
        <Navigation />
      </body>
    </html>
  );
}
