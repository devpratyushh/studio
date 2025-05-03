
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
    // Removed 'dark' class to default to light theme
    // Added 'animated-gradient' class to apply the animation from globals.css
    <html lang="en">
      <body className={cn(
        inter.variable,
        "font-sans antialiased min-h-screen flex flex-col items-center justify-center px-4 py-8" // Keep existing layout styles
        // The animation is now applied directly via the body tag selector in globals.css
        )}>
        <main className="flex-grow w-full flex items-center justify-center">
          {children}
        </main>
        <Toaster />
      </body>
    </html>
  );
}
