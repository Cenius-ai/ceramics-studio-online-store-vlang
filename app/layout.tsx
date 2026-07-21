import type { Metadata } from 'next';
import '@fontsource/urbanist/400.css';
import '@fontsource/urbanist/600.css';
import '@fontsource/urbanist/700.css';
import '@fontsource/mulish/400.css';
import '@fontsource/mulish/500.css';
import '@fontsource/mulish/700.css';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { NavPanel } from '@/components/NavPanel';

export const metadata: Metadata = {
  title: 'Terra & Kiln — Handmade Ceramics Studio',
  description: 'Discover unique wheel‑thrown ceramics, from mugs and bowls to vases and teapots. Every piece is crafted by hand in our mountain studio.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased">
        <CartProvider>
          <div className="flex flex-col lg:flex-row min-h-screen">
            {/* Left panel — sticky brand + nav */}
            <NavPanel />
            {/* Right panel — scrolling content */}
            <main className="flex-1 lg:w-1/2 lg:ml-[50vw] min-h-screen">
              {children}
            </main>
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
