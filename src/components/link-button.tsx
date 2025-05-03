import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ExternalLink } from 'lucide-react';

interface LinkButtonProps {
  href: string;
  label: string;
  icon?: React.ReactNode;
  openInAppScheme?: string; // Optional: for attempting to open in native app
  onHover?: (color: string | null) => void; // Callback for hover effect
  hoverColor?: string; // Color to use for background on hover
}

export function LinkButton({ href, label, icon, openInAppScheme, onHover, hoverColor }: LinkButtonProps) {
  // Note: openInAppScheme effectiveness varies greatly across platforms and browsers.
  // Standard HTTPS link is the most reliable fallback.
  const effectiveHref = openInAppScheme || href;

  const handleMouseEnter = () => {
    if (onHover && hoverColor) {
      onHover(hoverColor);
    }
  };

  const handleMouseLeave = () => {
    if (onHover) {
      onHover(null); // Reset color
    }
  };

  return (
    <Link
      href={effectiveHref}
      target="_blank" // Open in new tab/window by default
      rel="noopener noreferrer"
      className={cn(
        "glassy-button glassy-hover-target flex items-center justify-center text-foreground p-3 md:p-4 w-full text-center text-sm md:text-base font-medium",
        "hover:scale-105 transform transition-transform duration-200"
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {icon && <span className="mr-2">{icon}</span>}
      <span>{label}</span>
      <ExternalLink className="ml-auto h-4 w-4 opacity-70" />
    </Link>
  );
}
