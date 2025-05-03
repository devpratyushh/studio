
import type {Metadata} from 'next';
import { Inter } from 'next/font/google'; // Using Inter for a modern feel
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { cn } from "@/lib/utils";

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap', // Ensure font loads properly
});

export const metadata: Metadata = {
  title: "Pratyush Mishra", // Updated title
  description: "Pratyush Mishra's Links - Content Creator | Developer", // Updated description
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={cn(
        inter.variable,
        "font-sans antialiased min-h-screen flex flex-col items-center justify-center px-4 py-8 relative" // Removed gradient animation class, added relative positioning
        )}>
        {/* Add the floating bubble element */}
        <div className="floating-bubble"></div>
        <main className="flex-grow w-full flex items-center justify-center z-10"> {/* Ensure main content is above the bubble */}
          {children}
        </main>
        <Toaster />
      </body>
    </html>
  );
}
