
import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ExternalLink } from 'lucide-react'; // Keep external link icon for clarity

export interface ImageLinkItem {
  href: string;
  label: string;
  description: string;
  icon?: React.ReactNode;
  isFeatured?: boolean;
  onMouseEnter?: React.MouseEventHandler<HTMLAnchorElement>; // Add hover handlers
  onMouseLeave?: React.MouseEventHandler<HTMLAnchorElement>; // Add hover handlers
}

export function ImageLinkButton({
  href,
  label,
  description,
  icon,
  isFeatured,
  onMouseEnter,
  onMouseLeave
}: ImageLinkItem) {
  return (
    <Link
      href={href}
      target="_blank" // Open in new tab/window
      rel="noopener noreferrer"
      className={cn(
        "glassy-link-button glassy-hover-target relative", // Use updated glassy style for links
        "hover:scale-[1.02] transform transition-transform duration-200", // Subtle scale effect
        "text-left" // Ensure text aligns left
      )}
      onMouseEnter={onMouseEnter} // Pass hover handlers
      onMouseLeave={onMouseLeave} // Pass hover handlers
    >
      {/* Icon */}
      {icon && <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center"> {/* Removed icon background */}
                {icon}
              </div>}

      {/* Text Content */}
      <div className="flex-grow">
        <p className="font-semibold text-sm text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>

       {/* Featured Badge */}
      {isFeatured && (
        <span className="absolute top-2 right-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow">
          Featured
        </span>
      )}

      {/* Optional: Keep subtle external link icon if desired */}
      {/* <ExternalLink className="ml-auto h-4 w-4 opacity-50 flex-shrink-0" /> */}
    </Link>
  );
}
