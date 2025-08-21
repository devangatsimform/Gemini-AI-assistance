'use client';

import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import Link from 'next/link';

// Use dynamic import for client components
const ImageGeneratorComponent = dynamic(() => import('@/components/ImageGeneratorComponent'), {
  loading: () => <div className="flex items-center justify-center h-[50vh]">Loading image generator...</div>
});

export default function ImageGeneratorPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold mb-2">Gemini AI Descriptions</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          Generate detailed descriptions for images using Google&apos;s Gemini AI
        </p>
        <Link 
          href="/"
          className="text-blue-600 dark:text-blue-400 hover:underline"
        >
          ← Back to Chat
        </Link>
      </header>
      
      <main className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 md:p-6">
        <Suspense fallback={<div className="flex items-center justify-center h-[50vh]">Loading image generator...</div>}>
          <ImageGeneratorComponent />
        </Suspense>
      </main>
      
      <footer className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
        <p>
          Powered by{' '}
          <a 
            href="https://ai.google.dev/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            Google Gemini
          </a>
        </p>
      </footer>
    </div>
  );
}
