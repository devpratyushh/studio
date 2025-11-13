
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
  colorClass?: string;
  isActive?: boolean;
  embedUrl?: string;
  gradient?: string;
}

export function ImageLinkButton({
  href,
  label,
  description,
  icon,
  isFeatured,
  colorClass,
  isActive
}: ImageLinkItem) {
  const isUnsplash = label === 'Unsplash';
  const descriptionColor = isUnsplash ? 'text-gray-400' : 'text-gray-200';
  const labelColor = isUnsplash ? 'text-white' : 'text-white';
  
  return (
    <Link
      href={href}
      target="_blank" // Open in new tab/window
      rel="noopener noreferrer"
      className={cn(
        "neobrutalist-button relative text-left",
        colorClass,
        isUnsplash && "unsplash-shadow",
        isActive && "ring-2 ring-offset-2 ring-offset-background ring-border"
      )}
    >
      {/* Icon */}
      {icon && <div className={cn("flex-shrink-0 w-8 h-8 flex items-center justify-center")}>
                {icon}
              </div>}

      {/* Text Content */}
      <div className={cn("flex-grow")}>
        <p className={cn("font-bold text-lg", labelColor)}>{label}</p>
        <p className={cn("text-sm", descriptionColor)}>{description}</p>
      </div>

       {/* Featured Badge */}
      {isFeatured && (
        <span className="absolute top-2 right-2 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full border-2 border-border">
          Featured
        </span>
      )}
    </Link>
  );
}

    