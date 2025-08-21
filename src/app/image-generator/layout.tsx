import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Image Generator - Gemini AI',
  description: 'Generate images from text using Google Gemini AI',
};

export default function ImageGeneratorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
