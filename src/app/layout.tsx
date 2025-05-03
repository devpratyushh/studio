
import type {Metadata} from 'next';
import { Inter } from 'next/font/google'; // Using Inter for a modern feel
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { cn } from "@/lib/utils";

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: "Pratyush's Hub",
  description: "A compilation of Pratyush's links.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Removed 'dark' class to default to light theme based on globals.css
    <html lang="en">
      <body className={cn(inter.variable, "font-sans antialiased min-h-screen flex flex-col")}>
        <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
          {children}
        </main>
        <Toaster />
      </body>
    </html>
  );
}

    