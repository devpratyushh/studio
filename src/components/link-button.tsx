
import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ExternalLink } from 'lucide-react';

interface LinkButtonProps {
  href: string;
  label: string;
  icon?: React.ReactNode;
  openInAppScheme?: string; // Optional: for attempting to open in native app
}

export function LinkButton({ href, label, icon, openInAppScheme }: LinkButtonProps) {
  // Note: openInAppScheme effectiveness varies greatly across platforms and browsers.
  // Standard HTTPS link is the most reliable fallback.
  const effectiveHref = openInAppScheme || href;

  return (
    <Link
      href={effectiveHref}
      target="_blank" // Open in new tab/window by default
      rel="noopener noreferrer"
      className={cn(
        "glassy-button glassy-hover-target flex items-center justify-center text-foreground p-3 md:p-4 w-full text-center text-sm md:text-base font-medium",
        "hover:scale-105 transform transition-transform duration-200" // Keep scale effect
      )}
    >
      {icon && <span className="mr-2">{icon}</span>}
      <span>{label}</span>
      <ExternalLink className="ml-auto h-4 w-4 opacity-70" />
    </Link>
  );
}

    